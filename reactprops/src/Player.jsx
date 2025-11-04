import React from 'react'
import Card from "react-bootstrap/Card";
import players from './players';

const Player = ({
    el={
        name: 'unknown',
        team: 'unknown',
        nationality :'unknown',
        age: 18 ,
        jerseyname:'uhjdxq',
        image:'hdhjs'

    }
}) => {
  return (
    <Card style={{ width: '18rem' }}>
    <Card.Img variant="top" src={el.imageUrl} />
    <Card.Body>
      <Card.Title>
          name :{el.name}
      </Card.Title>
      <Card.Text>
          team : {el.team}
      </Card.Text>
      <Card.Text>
          nationality : {el.nationality}
      </Card.Text>
      <Card.Text>
          jerseynumber: {el.jerseynumber}
      </Card.Text>
      <Card.Text>
          age: {el.age}
      </Card.Text> 
    </Card.Body>
  </Card>
);
}
export default Player