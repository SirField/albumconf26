# Ideias para o site da CONF 26

## O que é mais importante
1. **Mais inscrições**: o site existe para levar as pessoas ao formulário. O botão fixo na parte de baixo do celular ajuda nisso.
2. **Menos esquecimento**: com o "Salvar na agenda", o celular da pessoa lembra a data sozinho.
3. **Mais gente convidada**: o "Convidar no WhatsApp" espalha a conferência entre amigos e células da igreja.
4. **Mais confiança**: as presenças confirmadas mostram quem vai ministrar.
5. **Menos dúvidas no WhatsApp**: as perguntas frequentes respondem antes de a pessoa perguntar.

## Como fica no site (em ordem)
1. **Botão fixo "Garantir inscrição"** (só no celular): aparece quando a pessoa passa do início da página e leva ao formulário do Google.
2. **"Salvar na agenda"** na seção Programação: um botão para o Google Agenda e outro que baixa o evento para a agenda do iPhone. O evento vai de 12 a 13 de dezembro, das 09h às 21h, com o local "Missão Apostólica Imersão em Apolo III".
3. **"Convidar no WhatsApp"** na seção Contato: abre o WhatsApp com uma mensagem pronta (datas, entrada gratuita e link do site) para a pessoa escolher a quem enviar.
4. **Presenças confirmadas**: uma nova seção antes da galeria, com Ap. Washington Arruda, Pr. Wagner, Pr. Zeca, Diva Alves e Ministério de Louvor MAI. Cada um aparece com a sua arte oficial, sem horários nem textos sobre eles.
5. **Nova arte de domingo (13/12)** no rolo de artes.
6. **Perguntas frequentes**: cada pergunta abre ao tocar. Só entram respostas que já estão no site (entrada gratuita, o que o credenciamento garante, EMAMU, alimentação para quem se credenciar). Perguntas como "posso me inscrever no dia?" só entram se você me passar a resposta.

## Cuidados
- Nada de informação inventada: nomes, datas e respostas saem só do que você enviou.
- A página continua sendo uma só, pensada primeiro para celular.

## Detalhes técnicos
- Tudo fica em src/routes/index.tsx. O botão fixo aparece pela posição da rolagem e fica escondido a partir da largura md.
- A agenda usa um link do Google Calendar e um arquivo .ics gerado no navegador.
- O convite usa wa.me/?text= e a mensagem vai codificada no link.
- A arte nova entra em src/assets/gallery via lovable-assets.
- Não precisa de banco de dados.
