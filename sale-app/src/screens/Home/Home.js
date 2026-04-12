import { useEffect, useState } from "react"
import MySpinner from "../../components/MySpinner";
import { Button, Card, Col, Row } from "react-bootstrap";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadProducts = async () => {
        try {
            let res = await Apis.get(endpoints['products']);
            res.data
        } catch (ex) {

        } finally {

        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <>
            <Row>
                {products.map(p =>
                    <>
                        <Col xs={6} md={3}>
                            <Card style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={p.image} />
                                <Card.Body>
                                    <Card.Title>{p.name}</Card.Title>
                                    <Card.Text>
                                        {p.price} VNĐ
                                    </Card.Text>
                                </Card.Body>
                                <Card.Body>
                                    <Button varient="danger">Đặt hàng</Button>
                                    <Card.Link href="#"></Card.Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    </>
                )}
            </Row>

            {loading && <MySpinner />}
        </>
    )
}

export default Home;