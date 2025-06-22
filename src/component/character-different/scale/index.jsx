/* components */
import { memo } from 'react'
import { Slider } from 'antd'

const Scale = ({ value, onChange }) => {
  // Convert between scale value and slider value
  const toSliderValue = (scaleValue) => {
    if (!scaleValue) return 0.2 
    if (scaleValue === 'full') return 1.5 
    if (scaleValue.startsWith('origin-')) {
      return parseFloat(scaleValue.replace('origin-', ''))
    }
    return 0.5
  }

  const fromSliderValue = (sliderValue) => {
    if (sliderValue === 1.5) return 'full'
    if (sliderValue === 0.2) return 'origin'
    return `origin-${sliderValue}`
  }

  const handleChange = (sliderValue) => {
    const result = fromSliderValue(sliderValue);
    console.log('Scale slider changed:', { sliderValue, result });
    onChange(result);
  }

  return (
    <div className="scale-container">
      <Slider
        min={0.2}
        max={1.5}
        step={0.05}
        value={toSliderValue(value)}
        onChange={handleChange}
        tooltip={{
          formatter: (value) => `${value}x`
        }}
      />
      <style jsx>{`
        .scale-container {
          padding: 0 10px;
          margin-top: 8px;
        }
      `}</style>
    </div>
  )
}

export default memo(Scale)
