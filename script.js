async function getData() {

    try {

        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

        const data = await response.json();

        document.getElementById("output").innerHTML = `
        
        <div class="card">
            <h2>${data.name}</h2>
            <p>Email: ${data.email}</p>
            <p>City: ${data.address.city}</p>
        </div>
        
        `;

    } catch(error) {

        console.log("Error:", error);

    }

}