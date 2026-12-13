# Tirar os botões de inscrição

## O que muda
Todos os botões que levam ao formulário de inscrição saem do site:
1. **Topo da página (barra fixa)**: sai o botão "Inscrição".
2. **Abertura**: sai "Garantir minha inscrição"; fica só "Conhecer a programação".
3. **Credenciamento**: sai o botão no fim da seção; os textos sobre o que o credenciamento garante continuam.
4. **Celular**: sai a barra fixa "Garantir minha inscrição" que aparece ao rolar a página.

Nada mais muda.

## Detalhes técnicos
- Em src/routes/index.tsx: remover o link FORM do Nav, do hero e da seção Credenciamento, o componente StickyCta e a constante FORM.
- O rodapé pode perder o espaço extra embaixo no celular (pb-24), que só existia por causa da barra fixa.

# Convite para amanhã: Santa Ceia

## O que muda
Logo abaixo da contagem regressiva, na abertura, entra um destaque curto chamando para o 2º dia:
- Título: **"Amanhã tem Santa Ceia"**
- Texto: "Tudo o que vivemos hoje — ensino e perguntas e respostas — e mais a Santa Ceia. Domingo, 13/12, a partir das 09h. Não fique de fora!"
- Ao lado (ou acima, no celular), a arte oficial da Santa Ceia que já está no site.
- Botão "Convidar amigos no WhatsApp", com a mensagem pronta falando da Santa Ceia de amanhã.

Esse destaque só aparece até o fim do domingo (13/12, 21h); depois, some sozinho.

## Detalhes técnicos
- Novo bloco no hero de src/routes/index.tsx, mostrado quando countdownState não é "over"; usa art(8) e wa.me/?text= com a mensagem da Santa Ceia.

# Tirar as mesas-redondas

- Na seção Programação, sai o item "Mesas-redondas". Ficam "Períodos de ensino" e "Perguntas aos preletores" (o texto deste deixa de citar "painéis" e passa a dizer "momento de perguntas e respostas com o público").
- A lista de dúvidas e o credenciamento que citam "painéis" passam a dizer "perguntas e respostas".
