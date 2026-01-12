import React from 'react'
import styled from 'styled-components'
import { dateFormat } from '../../utils/dateFormat';
import { bitcoin, book, calender, card, circle, clothing, comment, dollar, food, freelance, medical, money, piggy, stocks, takeaway, trash, tv, users, yt } from '../../utils/Icons';
import Button from '../Button/Button';

function IncomeItem({
    id,
    title,
    amount,
    date,
    category,
    description,
    deleteItem,
    indicatorColor,
    type
}) {

    const categoryIcon = () =>{
        switch(category) {
            case 'salary':
                return '💰';
            case 'freelancing':
                return '💼';
            case 'investments':
                return '📈';
            case 'stocks':
                return '📊';
            case 'bitcoin':
                return '₿';
            case 'bank':
                return '🏦';
            case 'youtube':
                return '📺';
            case 'other':
                return '💵';
            default:
                return '💰'
        }
    }

    const expenseCatIcon = () => {
        switch (category) {
            case 'education':
                return '📚';
            case 'groceries':
                return '🛒';
            case 'health':
                return '🏥';
            case 'subscriptions':
                return '📱';
            case 'takeaways':
                return '🍕';
            case 'clothing':
                return '👕';
            case 'travelling':
                return '✈️';
            case 'other':
                return '💸';
            default:
                return '💸'
        }
    }

    console.log('type', type)

    return (
        <IncomeItemStyled indicator={indicatorColor} type={type}>
            <div className="icon">
                {type === 'expense' ? expenseCatIcon() : categoryIcon()}
            </div>
            <div className="content">
                <h5>{title}</h5>
                <div className="inner-content">
                    <div className="text">
                        <p>{dollar} {amount}</p>
                        <p>{calender} {dateFormat(date)}</p>
                        <p>
                            {comment}
                            {description}
                        </p>
                    </div>
                    <div className="btn-con">
                        <Button 
                            icon={trash}
                            bPad={'0.6rem'}
                            bRad={'50%'}
                            bg={'var(--primary-color'}
                            color={'#fff'}
                            iColor={'#fff'}
                            hColor={'var(--color-green)'}
                            onClick={() => deleteItem(id)}
                        />
                    </div>
                </div>
            </div>
        </IncomeItemStyled>
    )
}

const IncomeItemStyled = styled.div`
    background: #FCF6F9;
    border: 2px solid #FFFFFF;
    box-shadow: 0px 2px 20px rgba(0, 0, 0, 0.08);
    border-radius: 15px;
    padding: 1rem 1.2rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    color: #222260;
    transition: all 0.3s ease;
    min-height: 80px;
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0px 4px 25px rgba(0, 0, 0, 0.12);
        border-color: var(--color-green);
    }
    
    .icon{
        width: 50px;
        height: 50px;
        border-radius: 12px;
        background: ${props => props.type === 'expense' 
            ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' 
            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid #FFFFFF;
        box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
        flex-shrink: 0;
        font-size: 1.5rem;
        
        i{
            font-size: 1.5rem;
            color: #fff;
        }
    }

    .content{
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: .4rem;
        min-width: 0;
        
        h5{
            font-size: 1rem;
            font-weight: 600;
            padding-left: 1.2rem;
            position: relative;
            margin: 0;
            color: rgba(34, 34, 96, 1);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            
            &::before{
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                width: .6rem;
                height: .6rem;
                border-radius: 50%;
                background: ${props => props.indicator};
            }
        }

        .inner-content{
            display: flex;
            justify-content: space-between;
            align-items: center;
            
            .text{
                display: flex;
                align-items: center;
                gap: 1rem;
                flex-wrap: wrap;
                min-width: 0;
                
                p{
                    display: flex;
                    align-items: center;
                    gap: 0.3rem;
                    color: rgba(34, 34, 96, 0.8);
                    font-size: 0.8rem;
                    margin: 0;
                    white-space: nowrap;
                    
                    &:first-child {
                        font-weight: 700;
                        font-size: 0.95rem;
                        color: rgba(34, 34, 96, 1);
                    }
                    
                    &:last-child {
                        max-width: 120px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                    }
                    
                    i {
                        color: rgba(34, 34, 96, 0.6);
                        font-size: 0.7rem;
                        flex-shrink: 0;
                    }
                }
            }
            
            .btn-con {
                flex-shrink: 0;
                
                button {
                    transition: all 0.3s ease;
                    padding: 0.6rem !important;
                    
                    &:hover {
                        transform: scale(1.1);
                        box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.15);
                    }
                    
                    i {
                        font-size: 0.9rem !important;
                    }
                }
            }
        }
    }
`;

export default IncomeItem;