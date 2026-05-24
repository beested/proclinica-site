# Site do Laboratório Pró Clínica

Primeira versão estática multipágina do novo site institucional.

## Páginas

- `index.html` - home com acessos principais, história, serviços, FAQ, canais de contato e localização.
- `laboratorio.html` - história e informações de controle de qualidade.
- `exames.html` - áreas laboratoriais e preparo inicial.
- `toxico.html` - página específica para exame toxicológico.
- `empresas.html` - atendimento para empresas e colaboradores.
- `duvidas.html` - instruções de coleta publicadas pelo laboratório.

## Visualização local

Abra `index.html` no navegador ou execute um servidor local a partir desta pasta:

```powershell
python -m http.server 4173
```

Depois acesse `http://localhost:4173`.

## Conteúdo confirmado

- História e localização baseadas no site público atual do laboratório.
- Telefones, horários, portal de resultados e áreas de exames obtidos do site atual.
- Orientações de coleta apresentadas na página de dúvidas foram adaptadas da página pública de instruções do próprio laboratório.
- Logo fornecida em `../identidade/logo.png` e copiada para `assets/logo.png` para publicação do site.
- Tubo clínico ilustrativo recortado com fundo transparente em `assets/tubo-clinico-flutuante.png`, usado no hero.

## Próximos dados necessários

- Lista completa de exames e demais preparos específicos.
- Convênios atendidos.
- Confirmação dos horários, contatos e referências de qualidade antes da publicação.
- Confirmação de escopo, processo e condições do atendimento empresarial.
- Depoimentos reais com autorização para publicação, caso essa seção seja desejada.
- Fotos reais do espaço ou da equipe, caso devam entrar no site final.
