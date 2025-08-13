import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';

function UserData(props) {
    const [userData, setUserData] = useState([]);
    
    const handleData = ()=>{ 
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((data) => setUserData(data))
            .catch((error) => console.log(error))
    }

    // useEffect(() => {
    //     fetch('https://jsonplaceholder.typicode.com/users')
    //         .then((res) => res.json())
    //         .then((data) => setUserData(data))
    //         .catch((error) => console.log(error))
    // }, [handleData])

    return (
        <div>
            <Container>
            <Button variant="primary" onClick={handleData}>Show Data</Button> <br/> <br/>
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>User Id</th>
                            <th>User Name</th>
                            <th>User Email</th>
                            <th>User Phone No.</th>
                            <th>User Address</th>
                        </tr>
                    </thead>
                    <tbody>
                       {
                        userData.map((value)=>{
                            return(
                                <tr>
                                    <td>{value.id}</td>
                                    <td>{value.name}</td>
                                    <td>{value.email}</td>
                                    <td>{value.phone}</td>
                                    <td>{value.address.city}</td>
                                </tr>
                            )
                        })
                       }
                    </tbody>
                </Table>
            </Container>
        </div>
    );
}

export default UserData;