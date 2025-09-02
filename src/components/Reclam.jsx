import React, { useState } from 'react'


const Reclam = () => {
	const [isVisible, setIsVisible] = useState(true)

	const handleClose = () => {
		setIsVisible(false)
	};

	if (!isVisible) return null;

	return (
		<div className='rec container'>
			<p className='rec_p'>Explore all our services.</p>
			<button className='btn_x' onClick={handleClose}>
				×
			</button>
		</div>
	)
}

export default Reclam;
