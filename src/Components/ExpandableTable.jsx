import React, { useState } from 'react';
import '../App.css'; // Import your CSS file

const DataTable = ({ data }) => {
  const [expandedYears, setExpandedYears] = useState([]);
  const [expandedMonths, setExpandedMonths] = useState({});
  const [expandedDates, setExpandedDates] = useState({});

  const toggleYear = (year) => {
    setExpandedYears((prevExpandedYears) =>
      prevExpandedYears.includes(year)
        ? prevExpandedYears.filter((y) => y !== year) 
        : [...prevExpandedYears, year]
    );
  };

  const toggleMonth = (year, month) => {
    setExpandedMonths((prevExpandedMonths) => {
      const key = `${year}-${month}`;
      return {
        ...prevExpandedMonths,
        [key]: !prevExpandedMonths[key],
      };
    });
  };

  const toggleDate = (year, month, date) => {
    setExpandedDates((prevExpandedDates) => {
      const key = `${year}-${month}-${date}`;
      return {
        ...prevExpandedDates,
        [key]: !prevExpandedDates[key],
      };
    });
  };

  const isYearExpanded = (year) => expandedYears.includes(year);
  const isMonthExpanded = (year, month) => expandedMonths[`${year}-${month}`];
  const isDateExpanded = (year, month, date) => expandedDates[`${year}-${month}-${date}`];

  return (
    <table className="custom-table">
    <thead>
      <tr>
        <th>Year</th>
        <th>Month</th>
        <th>Date</th>
        <th>Values</th>
      </tr>
    </thead>
    <tbody>
      {data.map((yearData) => (
        <React.Fragment key={yearData.date}>
          <tr onClick={() => toggleYear(yearData.years[0].year)}>
            <td>
              {isYearExpanded(yearData.years[0].year) ? '-' : '+'} {yearData.years[0].year}
            </td>
            <td colSpan="3"></td>
          </tr>
          {isYearExpanded(yearData.years[0].year) &&
            yearData.years[0].months.map((monthData) => (
              <React.Fragment key={monthData.month}>
                <tr onClick={() => toggleMonth(yearData.years[0].year, monthData.month)}>
                  <td></td>
                  <td>
                    {isMonthExpanded(yearData.years[0].year, monthData.month) ? '-' : '+'}{' '}
                    {monthData.month}
                  </td>
                  <td colSpan="2"></td>
                </tr>
                {isMonthExpanded(yearData.years[0].year, monthData.month) &&
                  monthData.dates.map((dateData) => (
                    <React.Fragment key={dateData.date}>
                      <tr onClick={() => toggleDate(yearData.years[0].year, monthData.month, dateData.date)}>
                        <td></td>
                        <td></td>
                        <td>
                          {isDateExpanded(yearData.years[0].year, monthData.month, dateData.date) ? '-' : '+'}{' '}
                          {dateData.date}
                        </td>
                        <td>
                          {isDateExpanded(yearData.years[0].year, monthData.month, dateData.date) &&
                            dateData.values.join(', ')}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
              </React.Fragment>
            ))}
        </React.Fragment>
      ))}
    </tbody>
  </table>
  );
};

export default DataTable;
