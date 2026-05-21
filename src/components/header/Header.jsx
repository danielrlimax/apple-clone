import './Header.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import { faMagnifyingGlass, faBagShopping } from '@fortawesome/free-solid-svg-icons';

import { footerColumns } from '../../data/data';

export default function Header() {
    const discoverSection = footerColumns
    .find(col => col.id === 'col-1')
    .sections.find(sec => sec.titulo === 'Descobrir e Comprar')
    const links = discoverSection.itens;

    return (
        <header className='header'>
            <ul className='header-list'>
                <li className='icons'><FontAwesomeIcon icon={faApple} /></li>
                {
                    links.map(
                        (link) => {
                            return(
                                <li key={link.id}> 
                                    <a href={link.link}> {link.nome}</a> 
                                </li>
                            )
                        }
                    )
                }

                <li className='icons'><FontAwesomeIcon icon={faMagnifyingGlass} /></li>
                <li className='icons'><FontAwesomeIcon icon={faBagShopping} /></li>
            </ul>
        </header>
    )
}