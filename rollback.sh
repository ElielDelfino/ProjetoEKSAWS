#!/bin/bash
set -euo pipefail

CLUSTER="${ECS_CLUSTER:-my-ecs-cluster}"
SERVICE="${ECS_SERVICE:-my-ecs-cluster-svc}"
TASK_FAMILY="${ECS_TASK_FAMILY:-my-ecs-cluster-app}"
REGION="${AWS_REGION:-us-east-1}"

echo "==> Revisões disponíveis para '${TASK_FAMILY}':"
ARNS=$(aws ecs list-task-definitions \
  --family-prefix "$TASK_FAMILY" \
  --sort DESC \
  --region "$REGION" \
  --query 'taskDefinitionArns[*]' \
  --output text)

printf "%-10s %-30s %-55s\n" "REVISÃO" "REGISTRADO EM" "REGISTRADO POR"
printf "%-10s %-30s %-55s\n" "-------" "-------------" "--------------"
for ARN in $ARNS; do
  REV=$(echo "$ARN" | grep -oE '[0-9]+$')
  INFO=$(aws ecs describe-task-definition \
    --task-definition "$ARN" \
    --region "$REGION" \
    --query 'taskDefinition.{a:registeredAt,b:registeredBy}' \
    --output text)
  DATE=$(echo "$INFO" | awk '{print $1}')
  BY=$(echo "$INFO" | awk '{print $2}' | grep -oP '(?<=assumed-role/)[^/]+')
  printf "%-10s %-30s %-55s\n" "$REV" "$DATE" "$BY"
done

echo ""
read -rp "Digite o ARN ou número da revisão para rollback: " TARGET

# Aceita número simples (ex: 5) ou ARN completo
if [[ "$TARGET" =~ ^[0-9]+$ ]]; then
  TARGET="${TASK_FAMILY}:${TARGET}"
fi

echo ""
echo "==> Fazendo rollback para: ${TARGET}"
aws ecs update-service \
  --cluster "$CLUSTER" \
  --service "$SERVICE" \
  --task-definition "$TARGET" \
  --region "$REGION" \
  --query 'service.{status:status,taskDefinition:taskDefinition}' \
  --output table

echo ""
echo "==> Aguardando serviço estabilizar..."
aws ecs wait services-stable \
  --cluster "$CLUSTER" \
  --services "$SERVICE" \
  --region "$REGION"

echo "==> Rollback concluído com sucesso."
