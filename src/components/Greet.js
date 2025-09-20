import React from 'react'


const Greet = (props) => {
    console.log(props)
    return (
        <div>
            <h1>Hello, {props.name}! a.k.a {props.heroName}</h1>
            {props.children /* to access children props */}
        </div>
    )
}

export default Greet

