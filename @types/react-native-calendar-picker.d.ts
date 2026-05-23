declare module "react-native-calendar-picker" {
  import { ComponentType } from "react";
  import { StyleProp, ViewStyle, TextStyle, ColorValue } from "react-native";

  export interface CalendarPickerProps {
    onDateChange: (date: Date, type?: "START_DATE" | "END_DATE") => void;
    selectedStartDate?: Date;
    selectedEndDate?: Date;
    allowRangeSelection?: boolean;
    selectedDayColor?: ColorValue;
    selectedDayTextColor?: ColorValue;
    todayBackgroundColor?: ColorValue;
    todayTextStyle?: StyleProp<TextStyle>;
    textColor?: ColorValue;
    backgroundColor?: ColorValue;
    width?: number;
    height?: number;
    minDate?: Date;
    maxDate?: Date;
    weekdays?: string[];
    months?: string[];
    previousTitle?: string;
    nextTitle?: string;
    previousTitleStyle?: StyleProp<TextStyle>; // 👈
    nextTitleStyle?: StyleProp<TextStyle>; // 👈
    monthTitleStyle?: StyleProp<TextStyle>; // 👈
    yearTitleStyle?: StyleProp<TextStyle>; // 👈
    scaleFactor?: number;
    customDatesStyles?: object[];
    enableDateChange?: boolean;
    headingLevel?: number;
    startFromMonday?: boolean;
    showDayStragglers?: boolean;
    disabledDates?: Date[] | ((date: Date) => boolean);
    disabledDatesTextStyle?: StyleProp<TextStyle>;
    selectedRangeStyle?: StyleProp<ViewStyle>;
    selectedRangeStartStyle?: StyleProp<ViewStyle>;
    selectedRangeEndStyle?: StyleProp<ViewStyle>;
    dayLabelsWrapper?: StyleProp<ViewStyle>;
    containerStyle?: StyleProp<ViewStyle>;
  }

  const CalendarPicker: ComponentType<CalendarPickerProps>;
  export default CalendarPicker;
}
