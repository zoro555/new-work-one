import './App.css'
import Nav from './components/Nav'
import { Routes, Route } from 'react-router-dom'

import Reclam from './components/Reclam'
import Section from './components/Section'
import Section2 from './components/Section2'
import Section3 from './components/Section3'
import Section4 from './components/Section4'
import Section5 from './components/Section5'
import Section6 from './components/Section6'
import Section7 from './components/Section7'
import Section8 from './components/Section8'
import Section9 from './components/Section9'
import Footer from './components/Footer'

function App() {
	return (
		<div className='App'>
			<Reclam />
			<Nav />
			<Section />
			<Section2 />
			<Section3 />
			<Section4 />
			<Section5 />
			<Section6 />
			<Section7 />
			<Section8 />
			<Section9 />
			<Footer />

			<Routes>
				<Route path='/' element={<our-story />} />
				<Route path='/blog' element={<blog />} />
				<Route path='/contact' element={<contact />} />
				<Route path='/pricing' element={<pricing />} />
			</Routes>
		</div>
	)
}

export default App
