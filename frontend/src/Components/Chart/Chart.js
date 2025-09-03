import React from 'react'
import {Chart as ChartJs, 
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js'

import {Line} from 'react-chartjs-2'
import styled from 'styled-components'
import { useGlobalContext } from '../../context/globalContext'
import { dateFormat } from '../../utils/dateFormat'

ChartJs.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
)

function Chart() {
    const {incomes, expenses} = useGlobalContext()

   // Collect all dates (but keep real Date objects for sorting)
const allDates = [
    ...incomes.map((inc) => new Date(inc.date)),
    ...expenses.map((exp) => new Date(exp.date))
];

// Remove duplicates & sort by calendar order
const uniqueDates = [...new Set(allDates.map(d => d.getTime()))] // remove dupes
    .sort((a, b) => a - b)                                      // sort
    .map(time => dateFormat(new Date(time)));                   // format back for labels

 const data = {
        labels: uniqueDates,
        datasets: [
            {
                label: 'Income',
                data: uniqueDates.map(date => {
                    const total = incomes
                        .filter(inc => dateFormat(inc.date) === date)
                        .reduce((sum, inc) => sum + inc.amount, 0);
                    return total;
                }),
                borderColor: 'rgba(0, 200, 0, 0.8)',
                backgroundColor: 'rgba(0, 200, 0, 0.3)',
                pointBackgroundColor: '#00c853',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
            },
            {
                label: 'Expenses',
                data: uniqueDates.map(date => {
                    const total = expenses
                        .filter(exp => dateFormat(exp.date) === date)
                        .reduce((sum, exp) => sum + exp.amount, 0);
                    return total;
                }),
                borderColor: 'rgba(255, 0, 0, 0.8)',
                backgroundColor: 'rgba(255, 0, 0, 0.25)',
                pointBackgroundColor: '#ff1744',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
            }
        ]
    };




    return (
        <ChartStyled >
            <Line data={data} />
        </ChartStyled>
    )
}

const ChartStyled = styled.div`
    background: #FCF6F9;
    border: 2px solid #FFFFFF;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    padding: 1rem;
    border-radius: 20px;
    height: 100%;
`;

export default Chart