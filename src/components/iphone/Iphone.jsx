import Buttons from '../buttons/Buttons';
import ButtonSaiba from '../buttons/buttonSaiba/ButtonSaiba';
import VoidButton from '../buttons/voidButton/VoidButton';
import './Iphone.css';

export default function Iphone(){
    return (
        <div className='iphone'>
            <div className='iphone-text'>
                <h2>iPhone</h2>
                <p>Conheça a nova geração do iPhone.</p>
            </div>
            
            <Buttons />
            
        </div>
        
    )
}