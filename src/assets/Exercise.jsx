function Exercise(){
    function callFun(){
        alert("function called")
    }
    return(
        <div>
            <h2>React JSX Exercise </h2>
            <img src="https://cdn.pixabay.com/photo/2020/05/01/08/33/building-5115897_640.jpg"
            alt="Anil Sidhu"
            class="photo"
            />
            <img src="https://cdn.pixabay.com/photo/2025/04/22/14/51/flowers-9550386_640.png"
            alt=""
            class="photo"
            />
            <ul>
                <li>Invent new traffic light</li>
                <li>Car photo</li>
                <li>Improve the spectrm technolgy</li>
            </ul>
            <button onClick={callFun}>Click Me!</button>
        </div>
    )
}
export default Exercise;