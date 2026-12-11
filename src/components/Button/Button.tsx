
function Button({name , bg}) {
  return (
    <div>
    <button type="button" className="btn btn-primary border-0 mt-5 mb-5 ps-4 pe-4" style={{borderRadius:"19px" , background:"orange-200" ,backgroundColor:`${bg}`  ,color:'#d36a45' }}>{name}</button>
    </div>
  )
}

export default Button