# O papel das Constraints e dos Tipos de Dados no Postman

O uso de **Constraints (restrições)** e **Tipos de Dados** no Postman funciona como um verdadeiro **contrato técnico** que protege o front-end em aplicações React Native contra falhas estruturais.

Ao validar os **tipos de dados** — como garantir que um campo de preço seja do tipo `Number` e não `String` — evita-se que o JavaScript execute operações inválidas, o que poderia resultar em **telas brancas** ou até mesmo **crashes (fechamentos inesperados)** do aplicativo.

Já as **restrições lógicas** garantem a consistência das informações. Regras como impedir **idades negativas** ou **e-mails duplicados** asseguram que a API rejeite dados incoerentes antes mesmo que eles cheguem ao banco de dados ou comprometam a lógica da interface.

Essa abordagem estabelece uma **primeira linha de defesa**, permitindo que o aplicativo mobile:

- Receba dados previsíveis e consistentes  
- Trabalhe com respostas padronizadas  
- Trate erros de forma mais simples e eficiente  

Como resultado, o sistema se torna **mais estável, seguro e confiável**, proporcionando uma melhor experiência para o usuário final.