import NavBar from "./NavBar"

const Footer = () => {
  return (
    <div className='footer-container'>
        <footer className='footer'>
          &copy;{`${new Date().getFullYear()} PolicyTALKS`}
          <NavBar />
        </footer>
    </div>
  )
}

export default Footer
