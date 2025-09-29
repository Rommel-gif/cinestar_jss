const getCines = async () => {
    try {

        const response = await fetch(`http://localhost/cinestar_sweb_php/cines`);


        if (response.status !== 200) {
            throw new Error(`Error al cargar los cines. Estado: ${response.status}`);
        }

        const data = await response.json();
        const cines = data.data;


        if (cines && Array.isArray(cines) && cines.length > 0) {
            const cinesHtml = cines.map(cine => `				
                <div class="contenido-cine">
                    <img src="img/cine/${cine.id}.1.jpg" width="227" height="170"/>
                    <div class="datos-cine">
                        <h4>${cine.RazonSocial}</h4><br/>
                        <span>${cine.Direccion} - ${cine.Detalle}<br/><br/>Teléfono: ${cine.Telefonos}</span>
                    </div>
                    <br/>
                    <a href="cine.html?id=${cine.id}">
                        <img src="img/varios/ico-info2.png" width="150" height="40"/>
                    </a>
                </div>
            `).join(''); 

            let html = `<br/><h1>Nuestros Cines</h1><br/>${cinesHtml}`;
            

            document.getElementById('contenido-interno').innerHTML = html;
        } else {
            document.getElementById('contenido-interno').innerHTML = '<p>No se encontraron cines disponibles.</p>';
        }

    } catch (error) {

        console.error('Ocurrió un error en getCinesV2:', error);
        document.getElementById('contenido-interno').innerHTML = `<p>Error al cargar los datos: ${error.message}</p>`;
    }
}


getCines();