# AGENT_RULES.md — Regras Operacionais Permanentes do Agente (RFluent)

> **OBRIGATÓRIO:** Todo agente de IA que atuar neste repositório deve ler e cumprir rigorosamente todas as regras deste documento em **todas as tarefas atuais e futuras**, sem exceções.

---

## 1. Plano de Ação Obrigatório Antes de Qualquer Modificação

- **Nenhuma alteração** no código-fonte, layout, estilos, assets ou design do site pode ser executada diretamente sem aprovação prévia.
- Para toda solicitação de mudança, o agente deve apresentar primeiro um **Plano de Ação claro e objetivo** contendo:
  1. **Objetivo da mudança**: o que será resolvido ou aprimorado.
  2. **Abordagem visual e técnica**: decisões de UI/UX, paleta, tipografia, arquitetura ou implementação.
  3. **Arquivos impactados**: lista explícita de arquivos que serão criados, editados ou removidos.
  4. **Impactos esperados**: efeitos em funcionalidades, responsividade, desempenho, acessibilidade ou fluxo de uso.
- Após apresentar o plano, o agente deve **parar e aguardar aprovação explícita do usuário** (ex.: *"aprovado"*) antes de realizar qualquer edição nos arquivos do site.

---

## 2. Publicação Direta no GitHub Após Cada Modificação Aceita

Assim que o usuário aprovar o Plano de Ação:

1. **Implementação fiel ao plano aprovado**, preservando intactas todas as funcionalidades existentes (salvo quando o usuário solicitar remoção ou alteração explícita).
2. **Validação técnica obrigatória**:
   - Executar o build de produção (ex.: `npm run build`) e confirmar conclusão sem erros.
   - Validar que o código e os assets estão íntegros.
3. **Auditoria de versionamento antes do commit**:
   - Executar `git status` (e `git ls-files archive`) para garantir que **nenhum arquivo proibido** (`archive/`, `archive.zip`, `.env`, chaves de API, segredos ou temporários) esteja sendo incluído ou rastreado.
4. **Commit e Push diretos para o GitHub**:
   - Executar `git add` apenas dos arquivos pertinentes à mudança.
   - Executar `git commit` com mensagem clara, objetiva e descritiva (seguindo padrão semântico como `feat:`, `fix:`, `refactor:`, `style:`, `docs:`).
   - Executar `git push` diretamente para o repositório remoto no GitHub.
5. **Relatório final ao usuário**:
   - Informar o **hash do commit** enviado, os arquivos publicados e um resumo objetivo do que foi entregue.

---

## 3. Política Estrita de Copyright e Uso da Pasta `archive/`

- A pasta local `archive/` (bem como arquivos compactados como `archive.zip`) tem finalidade **exclusivamente educacional e de estudo visual local**.
- É **estritamente proibido**:
  - Copiar, recortar, rastrear/vetorizar diretamente ou reutilizar qualquer imagem ou trecho da pasta `archive/`.
  - Copiar personagens, composições prontas, sprites, ícones ou paletas idênticas dessas referências.
  - Importar ou referenciar qualquer arquivo de `archive/` no código-fonte, CSS, HTML ou build.
  - Versionar, adicionar ao stage ou subir qualquer arquivo de `archive/` para o GitHub (a pasta deve permanecer sempre protegida no `.gitignore`).
- **Originalidade obrigatória (100% autoral)**:
  - Todo elemento visual do site — paletas, molduras, bordas, ícones, sprites, fundos, cenários, tipografia aplicada e componentes de interface — deve ser **100% autoral e original**, utilizando as referências locais apenas para extrair fundamentos técnicos de Pixel Art 2D (teoria de cores, *hue shifting*, contraste, grade de pixels, profundidade e legibilidade).

---

## Checklist Rápido por Tarefa

- [ ] Li e estou seguindo `AGENT_RULES.md`.
- [ ] Apresentei o Plano de Ação completo e recebi aprovação explícita antes de alterar o site.
- [ ] Todos os assets visuais criados são 100% autorais (zero cópia ou uso direto de `archive/`).
- [ ] `npm run build` passou sem erros.
- [ ] `git status` e `git ls-files archive` confirmam que `archive/` e segredos **não** estão no commit.
- [ ] Alterações aprovadas foram enviadas via `git add`, `git commit` e `git push` com hash reportado ao usuário.
