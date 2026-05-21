import './LinksFooter.css';

export default function LinksFooter({ titulo, itens }) {
    return (
        <div className='div-section'>
            <h4 className='title'>{titulo}</h4>
            <ul className='list-footer'>
                {
                    itens.map((link)=>{
                        return(
                            <li className='item-list' key={link.id}>
                                <a href={link.link}>{link.nome}</a>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}