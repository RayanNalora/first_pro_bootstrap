
interface PropInterface {
    image:string ,
    title?:string,
    price:number,

}

function Card({image , title,price} :PropInterface): React.JSX.Element {
   
  return (
    <div>
        <img src={image}/>
       {price ?  <h1>{price}</h1> : " "}
       <>{title}</>
    </div>
  )
}

export default Card