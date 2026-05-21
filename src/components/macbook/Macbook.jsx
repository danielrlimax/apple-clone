import './Mackbook.css';

import Buttons from '../buttons/Buttons';

export default function Macbook(){
    return (
        <div className='macbook'>
            <div className='macbook-text'>
                <h2>MacBook</h2>
                <p>Conheça a nova geração do iPhone.</p>
            </div>
            
            <Buttons />
            
        </div>
        
    )
}