const getPeliculas = async () => {
    try {
      
        const id = (new URLSearchParams(window.location.search)).get('id');
        
      
        const response = await fetch(`http://localhost/cinestar_sweb_php/peliculas/${id}`);

     
        if (response.status !== 200) {
            throw new Error(`Error al cargar las películas. Estado: ${response.status}`);
        }

        const data = await response.json();
        const peliculas = data.data; // Asumimos que los datos están en 'data.data'

      
        if (peliculas && Array.isArray(peliculas) && peliculas.length > 0) {
            const htmlArray = peliculas.map(pelicula => `				
                <div class="contenido-pelicula">
                    <div class="datos-pelicula">
                        <h2>${pelicula.Titulo}</h2><br/>
                        <p>${pelicula.Sinopsis}</p>
                        <br/>
                        <div class="boton-pelicula"> 
                            <a href="pelicula.html?id=${pelicula.id}" >
                                <img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                            </a>
                        </div>
                        <div class="boton-pelicula"> 
                            <a href="https://www.youtube.com/v/${pelicula.Link}" target=_blank  onclick="return hs.htmlExpand(this, { objectType: 'iframe' } )" >
                                <img src="img/varios/btn-trailer.jpg" width="120" height="30" alt="Ver trailer"/>
                            </a>
                        </div> 
                    </div>
                    <img src="img/pelicula/${pelicula.id}.jpg" width="160" height="226"/><br/><br/>
                </div>
            `);
            const html = htmlArray.join('');

           
            document.getElementById('contenido-interno').innerHTML = html;
        } else {
            document.getElementById('contenido-interno').innerHTML = '<p>No se encontraron películas para este ID o el formato de datos no es correcto.</p>';
        }

    } catch (error) {
        
        console.error('Ocurrió un error en getPeliculasV2:', error);
        document.getElementById('contenido-interno').innerHTML = `<p>Error al cargar los datos: ${error.message}</p>`;
    }
}


getPeliculas();