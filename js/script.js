
// Elementos do dashboard
const status = document.getElementById('status');
const total = document.getElementById('total');
const integration = document.getElementById('integration');
const postsContainer = document.getElementById('posts');


// 1. Função para renderizar os registros
function RenderPosts(data) {

    // Atualizar indicadores
    total.textContent = data.length;
    integration.textContent = 'Conectada';
    status.textContent = 'Conectado';

    // Limpar registros anteriores
    postsContainer.innerHTML = '';

    // Verificar se existem registros
    if (data.length === 0) {
        postsContainer.innerHTML = '<p>Nenhum registro encontrado.</p>';
        return;
    }

    // Criar os cards
    data.forEach(post => {

        const card = document.createElement('div');
        card.classList.add('post');

        const title = document.createElement('h3');
        title.textContent = post.title;

        const body = document.createElement('p');
        body.textContent = post.body;

        const user = document.createElement('small');
        user.textContent = `Usuário: ${post.userId}`;

        card.append(title, body, user);

        postsContainer.appendChild(card);

    });

    console.log('Registros renderizados:', data);
}


// 2. Função para sincronizar todos os registros
async function SyncData() {

    try {

        status.textContent = 'Sincronizando...';
        integration.textContent = 'Carregando...';

        const response = await fetch(
            'https://jsonplaceholder.typicode.com/posts'
        );

        if (!response.ok) {
            throw new Error('Erro ao consultar posts');
        }

        const data = await response.json();

        console.log('Todos os posts:', data);

        // Renderizar os registros
        RenderPosts(data);

    } catch (error) {

        status.textContent = 'Falha na conexão';
        integration.textContent = 'Erro';

        console.error('Erro ao sincronizar:', error);

    }
}


// 3. Função para pesquisar posts por usuário
async function APIConsult() {

    try {

        // Capturar o ID informado
        const userId = document.getElementById('userId').value.trim();

        // Validar campo vazio
        if (!userId) {
            alert('Digite o ID do usuário.');
            return;
        }

        // Consultar usuários
        const usersResponse = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        if (!usersResponse.ok) {
            throw new Error('Erro ao consultar usuários');
        }

        const usersData = await usersResponse.json();

        console.log('Usuários disponíveis:', usersData);

        // Identificar o limite dinamicamente
        const totalUsers = usersData.length;

        // Validar ID
        if (
            !Number.isInteger(Number(userId)) ||
            Number(userId) < 1 ||
            Number(userId) > totalUsers
        ) {

            alert(`Informe um ID válido entre 1 e ${totalUsers}.`);
            return;

        }

        status.textContent = 'Consultando...';
        integration.textContent = 'Carregando...';

        // Consultar posts do usuário
        const postsResponse = await fetch(
            `https://jsonplaceholder.typicode.com/posts?userId=${encodeURIComponent(userId)}`
        );

        if (!postsResponse.ok) {
            throw new Error('Erro ao consultar posts');
        }

        const dataPosts = await postsResponse.json();

        console.log('Posts encontrados:', dataPosts);

        // Atualizar dashboard
        RenderPosts(dataPosts);

    } catch (error) {

        status.textContent = 'Falha na conexão';
        integration.textContent = 'Erro';

        console.error('Erro ao pesquisar:', error);

    }

}


// 4. Inicialização automática do dashboard
SyncData();
