export default function Lista(){
    return(
        <div>
             <h1>Linguagens mais utilizdas de programação</h1>
             {itens.map((item, index)=> (
                <p> key={index}{item}</p>
             ))}
        </div>
    )
}.