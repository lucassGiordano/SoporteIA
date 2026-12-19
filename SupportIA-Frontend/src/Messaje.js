export function sendMessage(e, message, setMessage, setListMessages) {
    e.preventDefault();
    if (!message.trim()) return;

    fetch('http://localhost:5000/api/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: message })
    })
    .then(response => {
        if (!response.ok) throw new Error('Error en el servidor');
        return response.json();
    })
    .then(data => {
        console.log("Guardado en la base de datos:", data);
        
        setListMessages(previousList => [...previousList, message]);
        setMessage("");
    })
    .catch(error => {
        console.error("No se pudo conectar con el backend:", error);
    });
}
