import { Container, Row } from "react-bootstrap"
import { Link } from "react-router-dom"

const Aside = () => {
  return (
    <>
      <Row className="mb-3">
        <Link to='/detail'>User Detail</Link>
      </Row>
      <Row className="mb-3">
        <Link to='/dashboard'>User Manager</Link>
      </Row>
    </>
  )
}

export default Aside
