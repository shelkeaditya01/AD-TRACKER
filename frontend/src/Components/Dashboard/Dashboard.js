import React, { useEffect } from 'react'
import styled from 'styled-components'
import { useGlobalContext } from '../../context/globalContext';
import History from '../../History/History';
import { InnerLayout } from '../../styles/Layouts';
import { dollar } from '../../utils/Icons';
import Chart from '../Chart/Chart';

function Dashboard() {
    const {totalExpenses,incomes, expenses, totalIncome, totalBalance, getIncomes, getExpenses } = useGlobalContext()
    useEffect(() => {
        getIncomes()
        getExpenses()
    }, [])

    return (
        <DashboardStyled>
            <InnerLayout>
                <h1>All Transactions</h1>
                <div className="stats-con">
                    <div className="chart-con">
                        <Chart />
                        <div className="amount-con">
                            <div className="income">
                                <h2>Total Income</h2>
                                <p>
                                    {dollar} {totalIncome()}
                                </p>
                            </div>
                            <div className="expense">
                                <h2>Total Expense</h2>
                                <p>
                                    {dollar} {totalExpenses()}
                                </p>
                            </div>
                            <div className="balance">
                                <h2>Total Balance</h2>
                                <p>
                                    {dollar} {totalBalance()}
                                </p>
                            </div>
                            <div className="transactions">
                                <h2>Total Transactions</h2>
                                <p>
                                    {incomes.length + expenses.length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="history-con">
                        <History />
                        <h2 className="salary-title">Min <span>Salary</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ${Math.min(...incomes.map(item => item.amount))}
                            </p>
                            <p>
                                ${Math.max(...incomes.map(item => item.amount))}
                            </p>
                        </div>
                        <h2 className="salary-title">Min <span>Expense</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ${Math.min(...expenses.map(item => item.amount))}
                            </p>
                            <p>
                                ${Math.max(...expenses.map(item => item.amount))}
                            </p>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </DashboardStyled>
    )
}

const DashboardStyled = styled.div`
    h1 {
        margin-bottom: 2rem;
    }
    .stats-con{
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 1.5rem;
        .chart-con{
            grid-column: 1 / 4;
            height: 400px;
            .amount-con{
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                grid-template-rows: repeat(2, 1fr);
                gap: 1rem;
                margin-top: 1.2rem;
                margin-bottom: 2rem;
                
                .income, .expense, .balance, .transactions{
                    background: #FCF6F9;
                    border: 2px solid #FFFFFF;
                    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                    border-radius: 15px;
                    padding: 1rem 0.8rem;
                    transition: all 0.3s ease;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    min-height: 100px;
                    
                    &:hover {
                        transform: translateY(-2px);
                        box-shadow: 0px 4px 25px rgba(0, 0, 0, 0.1);
                    }
                    
                    h2 {
                        font-size: 0.8rem;
                        margin-bottom: 0.6rem;
                        color: rgba(34, 34, 96, 0.7);
                        font-weight: 600;
                    }
                    
                    p{
                        font-size: 1.8rem;
                        font-weight: 700;
                        margin: 0;
                        color: rgba(34, 34, 96, 1);
                    }
                }
                
                .balance, .transactions {
                    margin-bottom: 1rem;
                }
            }
        }

        .history-con{
            grid-column: 4 / -1;
            padding-left: 0.5rem;
            
            h2{
                margin: 0.8rem 0;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            
            .salary-title{
                font-size: 1rem;
                margin: 1.5rem 0 0.6rem 0;
                color: rgba(34, 34, 96, 0.8);
                font-weight: 600;
                
                &:first-of-type {
                    margin-top: 2rem;
                }
                
                span{
                    font-size: 1.4rem;
                    color: rgba(34, 34, 96, 1);
                    font-weight: 700;
                }
            }
            .salary-item{
                background: #FCF6F9;
                border: 2px solid #FFFFFF;
                box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                padding: 0.8rem 1rem;
                border-radius: 15px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.6rem;
                transition: all 0.3s ease;
                min-height: 50px;
                
                &:hover {
                    transform: translateY(-1px);
                    box-shadow: 0px 3px 20px rgba(0, 0, 0, 0.08);
                }
                
                p{
                    font-weight: 600;
                    font-size: 1.2rem;
                    margin: 0;
                    color: rgba(34, 34, 96, 1);
                }
            }
        }
    }
`;

export default Dashboard;