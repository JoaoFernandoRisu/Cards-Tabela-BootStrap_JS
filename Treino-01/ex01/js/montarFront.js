import { listaConvenios } from "./convenios.js";

function montarCards(cards) {
   const convenios = document.querySelector('#convenios'); 
   let sp = 0, rj = 0, outros = 0;

   cards.forEach(convenio => {
        let cardHTML = `
            <div class="col-md-4 my-3">
              <div class="card">
                <div class="card-body">
                  <h6 class="card-title">${convenio.razao_social}</h6>
                  <p class="card-text m-0">
                    ${convenio.endereco_logradouro}, ${convenio.endereco_numero}, 
                    ${convenio.endereco_complemento}, ${convenio.endereco_bairro}, 
                    ${convenio.endereco_cep}, ${convenio.endereco_municipio_nome} - ${convenio.endereco_uf_sigla}
                  </p>
                  <a href="#" class="btn btn-primary mt-2">Acessar o site</a>
                </div>
              </div>
            </div>
        `;

        if (convenio.endereco_municipio_nome === 'Rio de Janeiro') {
            convenios.innerHTML += cardHTML;
            rj++;
        } 
        else if (convenio.endereco_municipio_nome === 'São Paulo') {
            convenios.innerHTML += cardHTML;
            sp++;
        } 
        else {
            convenios.innerHTML += cardHTML;
            outros++;
        }
   });

   document.querySelector('#totalSP').textContent = sp;  
   document.querySelector('#totalRJ').textContent = rj;  
   document.querySelector('#totalOutrosEstados').textContent = outros;  
}

montarCards(listaConvenios);
