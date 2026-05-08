import React from 'react'

const Card = (props) => {
  return (
   <div className="card">
        <div className="top"> 
          <button>
          <img src ={props.brandlogo}></img>
          </button>

        </div>
        <div className="centre">
          <h3>{props.company} <span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        <div className="bottom"></div>
        <div>
          <h3>{props.pay}</h3>
          <h2>Mumbai</h2>
        </div>
        <button> Apply now</button>
      </div>
  )
}

export default Card