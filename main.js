$(document).ready(function() {

    try {
        const endpoint = 'https://api.github.com/users/LeoTatarin';
        fetch(endpoint)

            .then(function(resposta) {

                if (!resposta.ok) {
                    throw new Error('Erro ao buscar os dados do GitHub: ' + resposta.status);
                }
                return resposta.json();
            })

            .then(function(json) {
                const nome = json.name;             // Nome completo
                const usuario = json.login;         // Nome de usuário do GitHub
                const avatar = json.avatar_url;     // URL da foto de perfil
                const repositorios = json.public_repos; // Quantidade de repositórios públicos
                const seguidores = json.followers;  // Quantidade de seguidores
                const seguindo = json.following;    // Quantidade de pessoas que o usuário segue
                const linkPerfil = json.html_url;   // Link para o perfil no GitHub

                $('#foto-perfil').attr('src', avatar);
                $('#profile-nome').text(nome);
                $('#usuario').text('@' + usuario);
                $('#repositorios').text(repositorios);
                $('#seguidores').text(seguidores);
                $('#seguindo').text(seguindo);
                $('#link-perfil').attr('href', linkPerfil);
            })

            .catch(function(erro) {
                alert('Ocorreu um erro ao buscar os dados do perfil. Tente novamente mais tarde.');
                console.error('Erro capturado:', erro);
            })

            .finally(function() {
                console.log('Requisição ao GitHub finalizada.');
            });

    } catch (erro) {
        console.error('Erro inesperado no script:', erro);
    }

});