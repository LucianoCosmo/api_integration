
async function APIConsult() {
    const status = document.getElementById('status');
    const total = document.getElementById('total');
    const integration = document.getElementById('integration');
    const postsContainer = document.getElementById('posts');

    try {

        status.textContent = 'Conectando...';
        integration.textContent = 'Carregando...';

        const response = await fetch(
            'https://jsonplaceholder.typicode.com/posts'
        );

        if (!response.ok) {
            throw new Error('Erro ao consultar API');
        }

        const data = await response.json();

        console.log(data);

        // Atualizando indicadores do dashboard
        total.textContent = data.length;
        integration.textContent = 'Conectada';
        status.textContent = 'Conectado';

        // Limpando registros anteriores
        postsContainer.innerHTML = '';

        // Criando os cards dentro do dashboard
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

    } catch (error) {

        status.textContent = 'Falha na conexão';
        integration.textContent = 'Erro';

        console.error('Erro ao consultar API:', error);

    }
}

APIConsult();
