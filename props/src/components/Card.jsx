
const Card = (props) => {
    console.log(props)
  return (
    <div className="Child">
        <h1>{props.user} {props.age}</h1>
        <p>Belongs to lucknow Uttar pradesh India </p>
        <img src=""></img>

        <button>View profile</button>
    </div>
  )
}

export default Card