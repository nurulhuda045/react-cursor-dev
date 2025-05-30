import ProductCard from '../boiler-plates/card_bp/ProductCard'
import Modal from '../boiler-plates/model_bp/Modal'
import { useState } from 'react'
import TableExample from '../boiler-plates/table_bp/TableExample'
import UserRegistrationForm from '../boiler-plates/registration_form_bp/UserRegistrationForm'
const products = [
  {
    id: 1,
    title: 'Product 1',
    price: 100,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.',
    buttonText: 'Add to cart',
  },
]


function App() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      {/* <h1>Hello World</h1> */}
      {/* <FeatureSection /> */}
      {/* <Dashboard /> */}
      {/* <UniqueIdentification /> */}
      {/* <PhotoLibraryPage /> */}

      {products.map((product) => (
        <ProductCard key={product.id} {...product} onClick={() => setIsOpen(true)} />
      ))}
      <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title="Modal Title"
      subtitle="Optional subtitle text"
      onOk={() => {
        // Handle OK action
        setIsOpen(false);
      }}
      onCancel={() => {
        // Handle Cancel action
        setIsOpen(false);
      }}
      showOverlay={false}
    >
      <p>Your modal content goes here</p>
    </Modal>
    <UserRegistrationForm/>
    <TableExample />
    </div>
  )
}

export default App
