document.addEventListener('DOMContentLoaded', () =>{

    const form = document.querySelector('#dados');
    const tbody = document.querySelector('#cotacoes');

    form.addEventListener('submit', (e) =>{
        e.preventDefault();

        const nome = document.querySelector('#nome').value.trim();
        const dependentes = Number(document.querySelector('#dependentes').value.trim());
        const tipoPlano = document.querySelector('#tipoPlano').selectedOptions[0].text;
        
        if(tipoPlano === '0'){
            alert('Por favor, selecione um plano!');
            document.querySelector('#tipoPlano').focus;
            return;
        }

        let valorDoPlano;
        if(tipoPlano === 'GNDI Smart 400'){
            valorDoPlano = 245;
        }else if(tipoPlano === 'GNDI Advance 700'){
            valorDoPlano = 379;
        }else if(tipoPlano === 'GNDI Premium 900'){
            valorDoPlano = 524;
        }else{
            valorDoPlano = 728;
        }

        let valorMensal = valorDoPlano*dependentes;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${nome}</td>
            <td>${tipoPlano}</td>
            <td>${valorDoPlano}</td>
            <td>${dependentes}</td>
            <td>${valorMensal.toFixed(1)}</td>
        `;

        tbody.prepend(tr);
        form.reset();

    });
});