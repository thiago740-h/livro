- Explique o conceito de Middleware no framework Express e por que ele é fundamental para processar requisições JSON vindas de um aplicativo mobile.

O Middleware funciona como um intermediário essencial que atua no ciclo entre o recebimento de uma requisição e o envio da resposta pelo servidor. No contexto de aplicativos mobile, sua importância é técnica: como o Node.js não interpreta nativamente o corpo das mensagens enviadas, o middleware express.json() é responsável por interceptar os dados brutos em formato JSON, convertê-los em um objeto JavaScript e anexá-los ao req.body. Sem essa função, o servidor seria incapaz de processar informações de formulários ou cadastros vindos do app.

- Quais são as principais diferenças entre um banco de dados NoSQL (orientado a documentos) e um banco SQL tradicional para um catálogo de livros que pode sofrer alterações constantes de estrutura?

A principal diferença reside na rigidez do esquema de dados. Enquanto o SQL tradicional exige tabelas com colunas pré-definidas e relações fixas, o NoSQL orientado a documentos (como o MongoDB) oferece um esquema flexível onde cada item do catálogo de livros pode ter campos diferentes. Para um catálogo que sofre alterações constantes, o NoSQL é ideal pois permite adicionar novos atributos ou metadados "on-the-fly", sem a necessidade de comandos complexos que poderiam interromper o funcionamento do banco de dados.

- Explique o papel do Hashing (via bcryptjs) e como ele protege os dados em caso de vazamento do banco.

O papel do hashing via bcryptjs é transformar a senha do usuário em uma sequência de caracteres única e irreversível através de cálculos matemáticos. Diferente da criptografia simples, o hash não pode ser transformado de volta na senha original. Ele protege os dados em caso de vazamento porque utiliza um "salt" (um valor aleatório adicionado ao processo), o que torna extremamente difícil para um invasor descobrir as senhas reais, mesmo que ele tenha acesso total aos códigos salvos no banco de dados.

- Qual a importância técnica e de segurança do arquivo .env e do pacote dotenv em um projeto que será compartilhado via GitHub ou implantado em produção?

O arquivo .env é utilizado para armazenar variáveis de ambiente, como senhas de banco de dados e chaves secretas de APIs, mantendo-as isoladas do código-fonte principal. O pacote dotenv é a ferramenta que carrega essas informações para o sistema em tempo de execução. Tecnicamente, isso é vital para a segurança porque impede que dados sensíveis sejam expostos publicamente ao enviar o projeto para o GitHub, além de permitir que o desenvolvedor use configurações diferentes para os ambientes de teste e de produção de forma organizada.