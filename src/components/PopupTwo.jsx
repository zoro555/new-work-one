import React from 'react'

const PopupTwo = ({onClose}) => {
  return (
		<div className='popup-overlay'>
			<div className='popup-content'>
				<button className='close-btn' onClick={onClose}>
					X
				</button>
				<form>
					<button type='submit' className='submit-btn'>
						Try for free
					</button>
				</form>
			</div>
		</div>
	)
}

export default PopupTwo