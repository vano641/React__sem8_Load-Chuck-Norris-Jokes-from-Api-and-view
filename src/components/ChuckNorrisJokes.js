import React, {useState} from "react";

const urlChuckNorrisApi = "https://api.chucknorris.io/jokes/random"

const ChuckNorrisJokes = () => {
    const [joke, setJoke] = useState("");
    const [jokes, setJokes] = useState([]);

    const fetchJoke = async () => {
        try {
            const response = await fetch(urlChuckNorrisApi);
            const data = await response.json();
            setJoke(data.value);
            setJokes([...jokes, data.value]);
        } catch (error) {
            console.error("Error getting joke", error);
        }
    };
        return (
            <div className="Joker">
                <h1>Шутка дня про Чака Норриса!</h1>
                <button onClick={fetchJoke}>Загрузить шутку</button>
                {joke && (
                    <div style={{
                            marginBottom: "20px",
                            padding: "10px",
                            border: "1px solid grey",
                            backgroundColor: "grey",
                        }}
                    >
                        <p>{joke}</p>
                    </div>
                )}
                <h3>Список шуток:</h3>
                {jokes.map((joke) => (
                    <div style={{
                            padding: "10px",
                            border: "1px solid grey",
                            marginBottom: "20px",
                        }}
                    >
                        <p>{joke}</p>

                    </div>
                ))}
            </div>
        );
    
};

export default ChuckNorrisJokes;