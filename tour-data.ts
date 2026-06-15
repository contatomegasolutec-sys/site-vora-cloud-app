import { TourStep } from '../context/tour-context';

export const PRESENTATION_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'BEM-VINDO À ELITE',
    segments: [
      { 
        text: 'Oláá! Bem-vindo ao Vóra Cloud app. Você acaba de desbloquear a ferramenta mais poderosa de gestão e inteligência de mercado. Eu sou a Átimos e vou te ajudar a DESCUBRIR TODAS AS NOVIDADES VOLTADAS AO SEU NEGÓCIO.', 
        audio: 'welcome_1.mp3' 
      }
    ]
  },
  {
    id: 'terminal',
    title: 'Tabela de Resultados',
    tab: 'terminal',
    segments: [
      { 
        text: 'Primeira parada: a tabela de resultados. Aqui, o motor do Vóra Cloud processa milhares de mensagens de contatos, comunidades e grupos selecionados. Transformando conversas de huma, ou várias contas de WhatsApp, em uma tabela de produtos, organizada e com margem de lucro. Para você e toda a sua equipe não perderem as ofertas dos distribuidores, e terem os melhores preços em um clique.', 
        audio: 'terminal_1.mp3' 
      }
    ]
  },
  {
    id: 'lists',
    title: 'SHOPPING VÓRA CLOUD',
    tab: 'lists',
    segments: [
      { text: 'Shopping: o melhor ponto de encontro para distribuidores, fornecedores e revendedores. Aqui você compartilha de uma só vez toda sua lista de produtos Informa as cidades que você atua E se conecta instantaneamente Ao mercado. Mantenha sua lista de produtos pública ou privada A hora que você saiba exatamente quem entra em contato com você.', audio: 'intro_shopping_1.mp3' }
    ]
  },
  {
    id: 'pos',
    title: 'PONTO DE VENDA (PDV)',
    tab: 'pos',
    segments: [
      { text: 'PDV, seu ponto de venda completo. Gerencie vendas, comissões e faturamento com uma interface intuitiva e ultra-rápida. Aqui é onde você visualiza, vende, adiciona e edita os produtos do seu estoque. Cadastra os novos clientes, gera comprovantes e confere seus históricos de transações. Envia cobranças, reserva produtos para clientes e define alertas para quando você empresta uma mercadoria para outros lojistas. Cadastra novos colaboradores, define métas, comissões, vales, bonificações, confere o desempenho da equipe, soma todos os valores a receber de cada funcionário e bate ponto de entrada e saída. Adicione despesas já pagas e futuras, tributações, entradas e saídas de caixa, faturamento, lucro e todas as métricas do financeiro da sua empresa.', audio: 'pos_1.mp3' }
    ]
  },
  {
    id: 'service_order',
    title: 'ORDENS DE SERVIÇO',
    tab: 'service_order',
    segments: [
      { text: 'Profissionalize sua assistência técnica com o Vóra Cloud O-S, o gerador de ordens de serviço que te ajuda sugerindo um check liste de teste de pontos estratégicos, locais a fotografar e itens a registrar ao receber um produto para assistência, troca ou garantia. Para gerar provas antes do início e durante o reparo. Além de permitir atualização e reenvio do orçamento com adição de serviços, despesas e fotos extras. Segurança total para você e seu cliente.', audio: 'os_1.mp3' }
    ]
  },
  {
    id: 'tax',
    title: 'CALCULADORA DE TAXAS',
    tab: 'tax',
    segments: [
      { text: 'Chega de perder dinheiro em taxas de maquininha. Nossa calculadora inteligente te ajuda a saber exatamente quanto cobrar nas vendas parceladas no cartão.', audio: 'tax_1.mp3' }
    ]
  },
  {
    id: 'edit_list',
    title: 'EDITOR DE LISTA',
    tab: 'edit_list',
    segments: [
      { text: 'O Editor de Lista permite clonar e editar listas dos seus fornecedores em um clique. Aqui, você define sua margem de lucro, notas de cabeçalho e rodapé, emojis e datas, e o sistema processa tudo de forma automática, melhora o texto e deixa tudo pronto para você precisar apenas compartilhar no seu WhatsApp.', audio: 'editor_1.mp3' }
    ]
  },
  {
    id: 'tools',
    title: 'CONSULTAR EQUIPAMENTOS',
    tab: 'tools',
    segments: [
      { text: 'Precisa de informações sobre procedência, tempo de uso e garantia de um produto? O módulo Consultar te ajuda a OBTER detalhes de milhares de equipamentos.', audio: 'tools_1.mp3' }
    ]
  },
  {
    id: 'comparison',
    title: 'COMPARAR MODELOS',
    tab: 'comparison',
    segments: [
      { text: 'Comparar: aqui você coloca os produtos lado a lado para visualizar as especificações técnicas de forma descomplicada. é a ferramenta definitiva para ajudar seu cliente a decidir qual produto comprar.', audio: 'compare_1.mp3' }
    ]
  }
];

export const INTERACTIVE_MODULES: Record<string, TourStep> = {
  terminal: {
    id: 'terminal_intro',
    title: 'Tabela de Resultados',
    segments: [
      { text: 'Tabela de Resultados: Aqui você transforma Uma ou várias contas de WhatsApp em uma tabela de produtos Atualizada em tempo real, para toda a sua equipe. Visualize em várias telas diferentes. Sem expor suas conversas e dados pessoais, O sistema monitora apenas os seus grupos, comunidades e contato selecionados.', audio: 'intro_terminal_1_a.mp3' },
      { text: 'Conecte as suas contas de WhatsApp. Selecione os fornecedores. Acompanhe as descobertas de produtos. Use barra de busca e os filtros para encontrar modelos específicos. Visualize em dezenas de telas de celulares, computadores ou tablets.', audio: 'intro_terminal_1_b.mp3' }
    ]
  },
  lists: {
    id: 'shopping_intro',
    title: 'SHOPPING VORA',
    segments: [
      { text: 'Shopping: o melhor ponto de encontro para distribuidores, fornecedores e revendedores. Adicione de uma só vez toda a sua lista de produtos, informe as cidades que você atende e se conecte instantaneamente ao mercado. Mantenha sua lista de produtos pública ou privada para que você saiba exatamente quem entra em contato com você. Defina alertas de interesse e receba notificações sempre que alguém publicar um produto pelo preço desejado.', audio: 'intro_shopping_1.mp3' },
      { text: 'Está com uma oferta imperdível e quer destacar seu produto? Utilize a opção de turbinar para ganhar muito mais visibilidade.', audio: 'intro_shopping_2.mp3' },
      { text: 'Cadastre seu perfil De vendedor Informe o seu segmento E cidades que você atende.', audio: 'intro_shopping_3.mp3' },
      { text: 'Aceite as solicitações de amizade para disponibilizar a sua lista privada de produtos aos revendedores que você escolher.', audio: 'intro_shopping_4.mp3' },
      { text: 'Aqui você visualiza a sua lista de revendedores parceiros, Desconecte se de quem você não tem mais interesse.', audio: 'intro_shopping_5.mp3' },
      { text: 'Adicione gratuitamente uma lista de produtos e comece a divulgar. Clique no botão de publicar para deixar a sua lista visível. Você pode ter várias listas de produtos.', audio: 'intro_shopping_6.mp3' }
    ]
  },
  'tax': {
    id: 'tax_intro',
    title: 'CALCULADORA DE TAXAS',
    segments: [
      { text: 'Calcule instantaneamente o valor total de uma venda parcelada para o seu cliente. Informe o valor que você deseja receber e veja o cálculo automático para todas as bandeiras de cartão.', audio: 'intro_tax_1.mp3' },
      { text: 'Adicione novas bandeiras de cartão clicando no botão de adição. Você pode configurar cores e nomes personalizados para cada operadora que sua loja utiliza.', audio: 'intro_tax_2.mp3' },
      { text: 'Copie a tabela completa de parcelas ou apenas uma linha específica para enviar rapidamente ao seu cliente via WhatsApp, clicando nos ícones de cópia nas colunas.', audio: 'intro_tax_3.mp3' },
      { text: 'No modal de configuração de bandeira, você define o nome da operadora, a cor de destaque e a quantidade máxima de parcelas permitida para esse plano.', audio: 'intro_tax_4.mp3' },
      { text: 'Personalize as configurações de cópia global. Escolha exibir ou ocultar a porcentagem da taxa, o valor total final ou o valor exato de cada parcela na mensagem enviada ao cliente.', audio: 'intro_tax_5.mp3' }
    ]
  },
  'edit_list': {
    id: 'edit_list_intro',
    title: 'EDITOR DE LISTAS',
    segments: [
      { text: 'Vóra Cloud: editor de listas inteligente. O seu atalho preferido para ganhar tempo ao editar a lista de preços do seu fornecedor. Preencha o formulário com o nome da sua loja, emojis preferidos e suas notas de cabeçalho e rodapé. Agora, sempre que você colar a lista de um distribuidor, você receberá a lista processada com os seus dados, presença e sua margem já adicionada.', audio: 'intro_edit_list_1.mp3' }
    ]
  },
  pos: {
    id: 'pos_intro',
    title: 'PONTO DE VENDA',
    segments: [
      { text: 'Este é o PDV, o ponto de vendas inteligente da VÓRA CLOUD. A seguir, veja como é fácil realizar sua primeira venda.', audio: 'intro_pos_venda1.mp3', postDelay: 1000 },
      { text: 'Visualize a sua galeria de produtos.', audio: 'intro_pos_venda2.mp3', postDelay: 4000 },
      { text: 'Veja as imagens do produto clicando no ícone de imagem.', audio: 'intro_pos_venda3.mp3', postDelay: 10000 },
      { text: 'Você pode conferir o preço de atacado do produto clicando no ícone de informações.', audio: 'intro_pos_venda4.mp3', postDelay: 5000 },
      { text: 'Se precisar, você pode copiar o texto com o preço do produto para enviar para um cliente.', audio: 'intro_pos_venda5.mp3', postDelay: 3000 },
      { text: 'Adicione o produto desejado ao carrinho.', audio: 'intro_pos_venda6.mp3' },
      { text: 'Pesquise por um cliente ou preencha o formulário com os dados.', audio: 'intro_pos_venda7.mp3', postDelay: 8000 },
      { text: 'Caso o seu cliente precise de internet para efetuar o pagamento? Ofereça a sua rede Wi-Fi, apresentando o QR Code ou informando o nome e a senha da rede.', audio: 'intro_pos_venda8.mp3', postDelay: 13000 },
      { text: 'Clique em "finalizar venda" para ir para a tela de pagamento.', audio: 'intro_pos_venda9.mp3', postDelay: 3000 },
      { text: 'Ao selecionar Pix, você pode usar os atalhos para apresentar os QR CODE de chaves Pix ao seu cliente.', audio: 'intro_pos_venda10.mp3', postDelay: 4000 },
      { text: 'Ao selecionar dinheiro, informe o valor pago e veja se há trôco a devolver.', audio: 'intro_pos_venda11.mp3', postDelay: 2000 },
      { text: 'Selecione o vendedor.', audio: 'intro_pos_venda12.mp3', postDelay: 2000 },
      { text: 'Clique em "finalizar transação" para ir para a tela do comprovante.', audio: 'intro_pos_venda13.mp3', postDelay: 3000 },
      { text: 'Selecione o tipo de papel de impressão, clique em "imprimir" ou faça o download do comprovante.', audio: 'intro_pos_venda14.mp3', postDelay: 3000 },
      { text: 'Pronto, venda finalizada.', audio: 'intro_pos_venda15.mp3' },
      { text: 'Agora que você tem um cliente satisfeito, peça a ele que avalie sua empresa no Google e também te siga no Instagram.', audio: 'intro_pos_venda16.mp3', postDelay: 8000 }
    ]
  },
  service_order: {
    id: 'os_intro',
    title: 'ORDENS DE SERVIÇO',
    segments: [
      { text: 'Inicie uma nova Ordem de Serviço selecionando a categoria do equipamento. Isso ativa o Check List específico para o tipo de reparo necessário.', audio: 'intro_os_1.mp3' },
      { text: 'Complete a vistoria técnica. Marque cada item testado e o estado estético do aparelho para evitar contestações futures do cliente.', audio: 'intro_os_checklist.mp3' },
      { text: 'Registre as evidências fotográficas do estado do aparelho no ato do recebimento. As fotos são armazenadas em alta definição na nuvem.', audio: 'intro_os_fotos.mp3' },
      { text: 'Na última etapa, adicione o valor do reparo, informe os prazos e valores de adiantamento. Depois, selecione o técnico responsável e finalize o processo de geração da ordem de serviço. Clique no botão de imprimir para imprimir o comprovante. Imprima também a etiqueta com senha e nome do cliente para colar no produto.', audio: 'intro_os_finalizar.mp3' },
      { text: 'Gerencie o histórico completo de assistência técnica. Utilize a barra de busca para encontrar a ordem de serviço desejada. Você pode buscar por número de série, nome do cliente, número de telefone, modelo do produto ou tipo de reparo.', audio: 'intro_os_history.mp3' },
      { text: 'Adicione novos detalhes às suas ordens de serviço, informando despesas extras e aditivos para reparos adicionais, adicione também novas fotos do decorrer do reparo.', audio: 'intro_os_details.mp3' },
      { text: 'Ao concluir o reparo, clique em finalizar para fechar essa ordem de serviço. Após isso, você não poderá adicionar mais detalhes. Clique no botão de Carrinho para transformar a sua ordem de serviço em uma venda no PDV.', audio: 'intro_os_finish_pdv.mp3' }
    ]
  },
  tools: {
    id: 'lookup_intro',
    title: 'CONSULTAR EQUIPAMENTO',
    segments: [
      { text: 'Verifique a procedência e o status de garantia de qualquer aparelho.', audio: 'intro_lookup_1.mp3' },
      { text: 'Acesse diretamente as bases oficiais da Anatel, Apple, Xiaomi e Samsung para conferir a garantia oficial e a situação legal do equipamento no Brasil. E tambem as ferramentas globais de terceiros para verificações avançadas de status de iCloud, bloqueios de operadora e histórico internacional.', audio: 'intro_lookup_2.mp3' }
    ]
  },
  comparison: {
    id: 'compare_intro',
    title: 'COMPARATIVO UNIVERSAL',
    segments: [
      { text: 'Dúvida entre dois modelos? Use o Motor Comparativo Universal. A inteligência artificial identifica a categoria dos produtos e gera uma matriz técnica focada no que realmente importa para a decisão de compra.', audio: 'intro_compare_1.mp3' },
      { text: 'Visualize o comparativo visual com imagens e especificações de processador, tela, bateria e câmeras lado a lado.', audio: 'intro_compare_3.mp3' }
    ]
  },
  bi: {
    id: 'bi_intro',
    title: 'BUSINESS INTELLIGENCE',
    segments: [
      { text: 'Tenha uma visão 360 graus da sua operação. O Dashboard de BI consolida faturamento, lucro líquido e ticket médio para decisões baseadas em dados.', audio: 'intro_bi_1.mp3' },
      { text: 'Visualize seu potencial de lucro futuro com base na valorização em tempo real do seu estoque atual.', audio: 'intro_bi_potential.mp3' }
    ]
  },
  pos_consignado: {
    id: 'pos_consignado',
    title: 'CONSIGNADO E RESERVADO',
    segments: [
      { text: 'Além de realizar uma venda com recebimento imediato do valor do produto, você também pode reservar produtos para um cliente ou até mesmo consignar o produto a outra loja.', audio: 'intro_pos_reservadoeconsignado_1.mp3' },
      { text: 'Adicione um produto ao carrinho.', audio: 'intro_pos_reservadoeconsignado_2.mp3', postDelay: 2000 },
      { text: 'Clique no botão de consignar.', audio: 'intro_pos_reservadoeconsignado_btn_consignar.mp3', postDelay: 2000 },
      { text: 'Selecione se você quer reservar ou permitir a saída do produto, informe os dados do cliente ou lojista, valor de garantia e defina o horário limite.', audio: 'intro_pos_reservadoeconsignado_3.mp3', postDelay: 8000 },
      { text: 'Clique no botão de consignados para acompanhar as suas reservas de produtos.', audio: 'intro_pos_reservadoeconsignado_transition.mp3', postDelay: 3000 },
      { text: 'Acompanhe as listas de produtos reservados ou consignados. Ao clicar em uma operação, você terá acesso aos botões de confirmar venda ou devolver o estoque, e também será lembrado do valor depositado como garantia.', audio: 'intro_pos_reservadoeconsignado_4.mp3', postDelay: 4000 },
      { text: 'Você poderá confirmar a venda do produto clicando em "Confirmar venda" ou cancelar a reserva clicando em "Devolver ao estoque".', audio: 'intro_pos_reservadoeconsignado_5.mp3', postDelay: 3000 }
    ]
  },
  pos_stock: {
    id: 'pos_stock',
    title: 'GESTÃO DE ESTOQUE',
    segments: [
      { text: 'Este é o gerenciador de estoque do sistema Vóra Cloud App. Aqui você adiciona produtos, gerencia o estoque e distribui entre as lojas filiais.', audio: 'intro_pos_estoque.mp3', postDelay: 2000 },
      { text: 'Clique em "Novo Produto" para cadastrar um item no sistema.', audio: 'intro_pos_16_trigger.mp3', postDelay: 2000 }
    ]
  },
  pos_product_form: {
    id: 'pos_product_form',
    title: 'CADASTRO DE PRODUTO',
    segments: [
      { text: 'Cadastre um novo produto! Infórme a categoria, marca e modêlo do produto.', audio: 'intro_pos_16_a.mp3', postDelay: 4000 },
      { text: 'Adicione imagens. Descrêva informações técnicas da variante.', audio: 'intro_pos_16_b.mp3', postDelay: 4000 },
      { text: 'Preço de custo. Preço de revenda no varejo. Preço de revenda no atacado.', audio: 'intro_pos_16_c.mp3', postDelay: 5000 },
      { text: 'Quantidade de produtos que está adicionando. Defina o estoque mínimo para receber alertas. Informe o desconto máximo permitido.', audio: 'intro_pos_16_d.mp3', postDelay: 5000 },
      { text: 'Você pode atribuir números de série aos seus produtos para rastrear o fluxo de vendas e possíveis devoluções.', audio: 'intro_pos_16_e.mp3', postDelay: 4000 },
      { text: 'Na sessão Rastreamento Híbrido, informe o nome do fornecedor e os números de série dos produtos. Digite manualmente os números de série, utilize um leitor de código ou use a câmera. Você também pode gerar suas próprias etiquetas de código e números de série para os produtos, nos padrões de código de barras ou QR CODE.', audio: 'intro_pos_16_f.mp3', postDelay: 8000 },
      { text: 'Clique no botão de adicionar variante para fixar o lote de produtos que você acabou de preencher.', audio: 'intro_pos_16_g.mp3', postDelay: 4000 },
      { text: 'Adicione vários lotes de produtos diferentes de uma só vez.', audio: 'intro_pos_16_h.mp3', postDelay: 3000 },
      { text: 'Após concluir, clique em "Gravar alterações" no topo da tela para salvar seus novos registros.', audio: 'intro_pos_16_i.mp3', postDelay: 2000 }
    ]
  },
  pricing: {
    id: 'pricing_intro',
    title: 'ESCOLHA DE PERFIL',
    segments: [
      { 
        text: 'Escolha como quer se conectar. Entre como vendedor para visualizar suas metas, bônus, comissões e vales. ou Entre como gestor para gerenciar os dados financeiros da empresa.', 
        audio: 'intro_financeiro_1.mp3' 
      }
    ]
  },
  pos_commission: {
    id: 'pos_commission_intro',
    title: 'PORTAL DE COMISSÕES',
    segments: [
      { 
        text: 'Escolha como quer se conectar. Entre como vendedor para visualizar suas metas, bônus, comissões e vales. ou Entre como gestor para gerenciar os dados financeiros da empresa.', 
        audio: 'intro_financeiro_1.mp3' 
      }
    ]
  },
  pos_commission_auth: {
    id: 'pos_commission_auth_intro',
    title: 'IDENTIFICAÇÃO',
    segments: [
      { 
        text: 'Identifique-se para acessar seu painel individual.', 
        audio: null 
      }
    ]
  },
  pos_commission_seller: {
    id: 'pos_commission_seller_intro',
    title: 'PAINEL DO COLABORADOR',
    segments: [
      { 
        text: 'Ao abrir o Painel de Funcionário, o colaborador consegue visualizar todas as metas detalhadas e acompanhá-las em tempo real.', 
        audio: 'intro_vendedor_seg1.mp3' 
      },
      { 
        text: 'Também é possível acompanhar os valores a receber das comissões de cada venda de acordo com a configuração individual de porcentagem.', 
        audio: 'intro_vendedor_seg2.mp3' 
      },
      { 
        text: 'Visualize também os valores já recebidos de vales e bonificações adicionadas pela empresa.', 
        audio: 'intro_vendedor_seg3.mp3' 
      },
      { 
        text: 'Todas as movimentações são detalhadas para que o colaborador possa conferir com o máximo de transparência.', 
        audio: 'intro_vendedor_seg4.mp3' 
      }
    ]
  },
  pos_commission_gestor: {
    id: 'pos_commission_gestor_intro',
    title: 'PAINEL DO GESTOR',
    segments: [
      { text: 'Cadastre seus vendedores e defina os níveis de acesso de cada um ao sistema, garantindo segurança e organização na sua equipe.', audio: 'gestor_vendedor.mp3', postDelay: 4000 },
      { text: 'Adicione bonificações à sua equipe.', audio: 'gestor_bonus.mp3', postDelay: 3000 },
      { text: 'Registre os adiantamentos e vales de cada colaborador.', audio: 'gestor_vale.mp3', postDelay: 3000 },
      { text: 'Defina metas globais de faturamento para toda a equipe.', audio: 'gestor_metas.mp3', postDelay: 3000 },
      { text: 'Configure as tributações e impostos aplicados às vendas.', audio: 'gestor_tributos.mp3', postDelay: 3000 },
      { text: 'Gerencie compromissos e agendamentos importantes.', audio: 'gestor_agenda.mp3', postDelay: 3000 },
      { text: 'Controle as saídas de caixa e custos fixos e variáveis.', audio: 'gestor_despesas.mp3', postDelay: 3000 },
      { text: 'Visualize gráficos detalhados de performance e evolução financeira.', audio: 'gestor_graficos.mp3', postDelay: 4000 },
      { text: 'Defina o salário base individual para cada colaborador.', audio: 'gestor_salario.mp3', postDelay: 3000 },
      { text: 'Visualize e gerencie as metas individuais de cada vendedor.', audio: 'gestor_metas_ind.mp3', postDelay: 3000 },
      { text: 'Organize a escala de trabalho e folgas da sua equipe.', audio: 'gestor_escala.mp3', postDelay: 3000 },
      { text: 'Acompanhe o registro de ponto e frequência dos funcionários.', audio: 'gestor_ponto.mp3', postDelay: 3000 },
      { text: 'Gere o PIN de segurança para o acesso rápido do vendedor.', audio: 'gestor_pin.mp3', postDelay: 3000 },
      { text: 'Edite as informações cadastrais e perfis de sua equipe.', audio: 'gestor_editar.mp3', postDelay: 3000 },
      { text: 'Configure os níveis de permissão de acesso para cada função.', audio: 'gestor_permissoes.mp3', postDelay: 3000 },
      { text: 'Zere as métricas de vendas e comissões para fechamento de período.', audio: 'gestor_zerar.mp3', postDelay: 3000 },
      { text: 'Transfira vendas ou vendedores entre diferentes lojas da rede.', audio: 'gestor_transfer.mp3', postDelay: 3000 },
      { text: 'Visualize o acerto do período de cada vendedor, somando bônus, salário base, comissões e descontando todos os adiantamentos.', audio: 'gestor_acerto.mp3', postDelay: 3000 }
    ]
  }
};
