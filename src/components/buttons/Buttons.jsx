import ButtonSaiba from "./buttonSaiba/ButtonSaiba"
import VoidButton from "./voidButton/VoidButton"
import './Buttons.css';

export default function Buttons(){
    return (
        <div className="buttons">
            <ButtonSaiba />
            <VoidButton />
        </div>
    )
}