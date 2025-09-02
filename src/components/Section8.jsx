import React from 'react'
import card1 from '../images/card1.png'
import card2 from '../images/card2.png'
import card3 from '../images/card3.png'
import slaq from '../images/slaq.png'

import '../App.css'
const Section8 = () => {
  return (
		<div className='section8 container'>
			<div className='sec8__text'>
				<p>Blog</p>
				<h3>Our latest blogs</h3>
				<p>Accumsan semper euismod dolor vitae metus.</p>
			</div>
			<div className='sec8__allcards'>
				<div className='sec8__cards'>
					<div className='sec8__card'>
						<img src={card1} alt='#' />
						<div className='button'>
							<button>Business</button> <p>7 min read</p>
						</div>
						<h2>Top 10 mistakes startaps in 2022 make and how to avoid them</h2>
						<p>
							Ipsum nostrum nihil. Veniam sit eius sed non accusamus ut
							officiis. Eligendi impedit rerum et beatae itaque corrupti. Sed
							nesciunt delectus sequi harum d
						</p>
						<img src={slaq} alt='#' className='slaq' />
					</div>
				</div>
				<div className='sec8__cards'>
					<div className='sec8__card'>
						<img src={card2} alt='#' />
						<div className='button'>
							<button>Business</button> <p>11 min read</p>
						</div>
						<h2>How many participants for a new hire interview</h2>
						<p>
							Et ad placeat quo rerum earum. Est est ea perspiciatis facere
							voluptas qui sit exercitationem autem. Qui maxime pariatur nobis
							est et culpa itaque consequatur.
						</p>
						<img src={slaq} alt='#' className='slaq' />
					</div>
				</div>
				<div className='sec8__cards'>
					<div className='sec8__card'>
						<img src={card3} alt='#' />
						<div className='button'>
							<button>Tools</button> <p>5 min read</p>
						</div>
						<h2>Two business tools that have made my job way easier</h2>
						<p>
							Est est ea perspiciatis facere voluptas qui sit exercitationem
							autem. Et ad placeat quo rerum earum. Qui maxime pariatur nobis
							est et culpa itaque consequatur.
						</p>
						<img src={slaq} alt='#' className='slaq' />
					</div>
				</div>
			</div>
			<div className='big__button'>
				<button>View all</button>
			</div>
		</div>
	)
}

export default Section8