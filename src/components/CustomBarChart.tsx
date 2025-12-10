import React, {useMemo} from 'react';
import {Dimensions} from 'react-native';
import {Box} from '@gluestack-ui/themed';
import Svg, {Rect, G, Text as SvgText, Line} from 'react-native-svg';

export const CustomBarChart = ({habits}: any) => {
  // Define the dynamic chart data using useMemo
  const data = useMemo(() => {
    if (!habits || habits.length === 0) {
      return {labels: [], habitData: [], colors: []}; // Return empty arrays
    }

    // Create custom labels
    const labels = habits.flatMap((habit: any) => [
      habit.habitName, // Full habit name
      `${habit.habitName} Goal`, // Habit goal
    ]);

    // Create habit data for the bars
    const habitData = habits.flatMap((habit: any) => [
      habit.habitGoalAchieved,
      habit.habitGoalSet,
    ]);

    // Assign colors alternately
    const colors = Array.from({length: habitData.length}, (_, index) =>
      index % 2 === 0 ? 'rgba(56, 95, 249, 0.85)' : 'rgba(243, 91, 47, 0.85)',
    );

    return {
      labels,
      habitData,
      colors,
    };
  }, [habits]);

  // Function to split text into multiple lines with two words per line
  const splitTextIntoLines = (text: string): string[] => {
    const words = text.split(' ');
    const lines: string[] = [];

    for (let i = 0; i < words.length; i += 2) {
      const line = words[i] + (words[i + 1] ? ` ${words[i + 1]}` : ''); // Combine two words
      lines.push(line);
    }

    return lines;
  };

  // Chart dimensions and parameters
  const chartHeight = 200;
  const chartWidth = Dimensions.get('screen').width; // Adjust width to fit screen with padding
  const barWidth = 30; // Adjust bar width for better spacing
  const barSpacing = 60; // Increase spacing between bars for clarity

  // Check if habitData is empty to prevent max calculation error
  const maxValue = data.habitData.length > 0 ? Math.max(...data.habitData) : 1; // Default to 1 to avoid division by zero

  // Generate Y-axis labels
  const yAxisLabels = Array.from({length: 6}, (_, i) =>
    Math.round((i * maxValue) / 5),
  ); // Generates 0, 20, 40, 60, 80, 100

  return (
    <Box pt={'$4'}>
      <Svg height={chartHeight + 80} width={chartWidth}>
        {/* Render Y-axis labels and grid lines first */}
        {yAxisLabels.map((label, index) => {
          const yPos = chartHeight - (label / maxValue) * chartHeight; // Calculate the Y position for the label

          // Render horizontal grid lines
          return (
            <G key={index}>
              <Line
                x1="30" // Start the line after the Y-axis labels
                y1={yPos + 8}
                x2={chartWidth}
                y2={yPos + 8}
                stroke="#e0e0e0" // Solid line color
                strokeWidth="1" // Line thickness
              />
              <SvgText
                x={15} // Adjust this value to ensure the label is visible
                y={yPos + 10} // Slight adjustment to center vertically
                fontSize="12"
                fill="#363636"
                textAnchor="end" // Align to the right
                fontFamily="Poppins">
                {label} {/* Show label as integer */}
              </SvgText>
            </G>
          );
        })}

        {/* Render the bars after the Y-axis labels and grid lines */}
        {data.habitData.map((value: any, index: number) => {
          const barHeight = (value / maxValue) * chartHeight; // Scale bars relative to max value
          const x = index * (barWidth + barSpacing) + 30; // Spacing between bars
          const y = chartHeight - barHeight; // Calculate y-position

          // Split the label into multiple lines
          const lines = splitTextIntoLines(data.labels[index]);

          return (
            <G key={index}>
              {/* Render each bar */}
              <Rect
                x={x}
                y={y + 8}
                width={barWidth}
                height={barHeight}
                fill={data?.colors[index]}
                rx={5} // Rounded corners
              />
              {/* Custom Labels under each bar */}
              {lines.map((line, lineIndex) => (
                <SvgText
                  key={lineIndex}
                  x={x + barWidth / 2} // Center the text under the bar
                  y={chartHeight + 30 + lineIndex * 15} // Adjust y-position for each line
                  fontSize="12"
                  fill="#363636"
                  textAnchor="middle"
                  fontFamily="Poppins"
                  fontWeight="normal">
                  {line}
                </SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Box>
  );
};
