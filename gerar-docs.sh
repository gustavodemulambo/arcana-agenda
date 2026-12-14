#!/bin/sh
# Junta os documentos oficiais em ARCANA_DOCS_COMPLETO.md (para anexar no ChatGPT). Rode: sh gerar-docs.sh
DOCS="ARCANA_MASTER_CONTEXT.md DECISION_LOG.md AGENT_HANDOFF.md ECOSYSTEM_ROADMAP.md PRODUCT_REGISTRY.md BRAND_GUIDELINES.md BRAND_SITE_STRUCTURE.md INTEGRATION_STRATEGY.md DEVELOPMENT_STATUS.md AGENDA_ROADMAP.md AGENDA_STATUS.md LAUNCH_CHECKLIST.md ASAAS_AUDIT.md SECURITY_PRIVACY_CHECKLIST.md OPERATING_COSTS.md AGENTS.md CLAUDE.md"
{
  echo "# ARCANA · documentação completa"
  echo
  echo "Gerado automaticamente por gerar-docs.sh a partir dos arquivos oficiais. Não edite aqui."
  for f in $DOCS; do echo; echo "---"; echo; echo "<!-- arquivo: $f -->"; echo; cat "$f"; done
} > ARCANA_DOCS_COMPLETO.md
echo "ARCANA_DOCS_COMPLETO.md gerado"
