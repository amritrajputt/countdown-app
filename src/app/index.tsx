import {
  Text,
  View,
  StyleSheet,
  Pressable,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Stack } from "expo-router";
import { useState, useEffect } from "react";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface TimeLeft {
  months: number;
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const STORAGE_KEY = "@countdown_target_date";

export default function Index() {
  const [targetDate, setTargetDate] = useState<Date>(() => {
    const defaultDate = new Date();
    defaultDate.setMonth(8);
    defaultDate.setDate(2);
    defaultDate.setHours(0, 0, 0, 0);
    if (defaultDate.getTime() <= new Date().getTime()) {
      defaultDate.setFullYear(defaultDate.getFullYear() + 1);
    }
    return defaultDate;
  });

  const [showPicker, setShowPicker] = useState<boolean>(false);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    months: 0,
    weeks: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const loadSavedDate = async () => {
      try {
        const savedDateStr = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedDateStr) {
          const parsedDate = new Date(savedDateStr);
          if (!isNaN(parsedDate.getTime())) {
            setTargetDate(parsedDate);
          }
        }
      } catch (e) {
        console.error("Failed to load target date from storage:", e);
      }
    };
    loadSavedDate();
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      if (!targetDate || isNaN(targetDate.getTime())) return;
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({
          months: 0,
          weeks: 0,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isPast: true,
        });
        return;
      }

      let tempDate = new Date(now.getTime());
      let months = 0;
      while (true) {
        const nextMonth = new Date(tempDate.getTime());
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        if (nextMonth.getTime() <= targetDate.getTime()) {
          months++;
          tempDate = nextMonth;
        } else {
          break;
        }
      }

      const remainingMsAfterMonths = Math.max(
        0,
        targetDate.getTime() - tempDate.getTime()
      );
      const remainingDaysAfterMonths = Math.floor(
        remainingMsAfterMonths / (1000 * 60 * 60 * 24)
      );

      const weeks = Math.floor(remainingDaysAfterMonths / 7);
      const days = remainingDaysAfterMonths % 7;

      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        months,
        weeks,
        days,
        hours,
        minutes,
        seconds,
        isPast: false,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const updateTargetDate = async (newDate: Date) => {
    if (!newDate || isNaN(newDate.getTime())) return;
    const normalizedDate = new Date(newDate);
    normalizedDate.setHours(0, 0, 0, 0);

    setTargetDate(normalizedDate);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, normalizedDate.toISOString());
    } catch (e) {
      console.error("Failed to save date to storage:", e);
    }
  };

  const onChangePicker = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      updateTargetDate(selectedDate);
    }
  };

  const formatOrdinalDate = (d: Date) => {
    if (!d || isNaN(d.getTime())) return "Select Date";
    const MONTHS = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const month = MONTHS[d.getMonth()] || "";
    const day = d.getDate();
    const year = d.getFullYear();

    let suffix = "th";
    if (day === 1 || day === 21 || day === 31) suffix = "st";
    else if (day === 2 || day === 22) suffix = "nd";
    else if (day === 3 || day === 23) suffix = "rd";

    return `${month} ${day}${suffix}, ${year}`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.mainWrapper}>
          <Pressable
            style={({ pressed }) => [
              styles.datePickerBox,
              pressed && styles.boxPressed,
            ]}
            onPress={() => setShowPicker(true)}
          >
            <Text style={styles.calendarIcon}>📅</Text>
            <Text style={styles.datePickerText}>{formatOrdinalDate(targetDate)}</Text>
          </Pressable>

          <Text style={styles.headingTitle}>You Have</Text>

          {timeLeft.isPast ? (
            <View style={styles.completedContainer}>
              <Text style={styles.completedEmoji}>🎉</Text>
              <Text style={styles.completedTitle}>Target Date Reached</Text>
            </View>
          ) : (
            <View style={styles.timerRow}>
              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>{timeLeft.months}</Text>
                </View>
                <Text style={styles.labelText}>Months</Text>
              </View>

              <Text style={styles.colonText}>:</Text>

              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>{timeLeft.weeks}</Text>
                </View>
                <Text style={styles.labelText}>Weeks</Text>
              </View>

              <Text style={styles.colonText}>:</Text>

              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>{timeLeft.days}</Text>
                </View>
                <Text style={styles.labelText}>Days</Text>
              </View>

              <Text style={styles.colonText}>:</Text>

              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>{timeLeft.hours}</Text>
                </View>
                <Text style={styles.labelText}>Hours</Text>
              </View>

              <Text style={styles.colonText}>:</Text>

              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>{timeLeft.minutes}</Text>
                </View>
                <Text style={styles.labelText}>Minutes</Text>
              </View>

              <Text style={styles.colonText}>:</Text>

              <View style={styles.timerUnit}>
                <View style={styles.digitCard}>
                  <Text style={styles.digitText}>
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </Text>
                </View>
                <Text style={styles.labelText}>Seconds</Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made by Amrit 😁</Text>
        </View>

        {showPicker && (
          <DateTimePicker
            value={targetDate}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            onChange={onChangePicker}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#0A0A0A",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 40,
  },
  mainWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  datePickerBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#333333",
    backgroundColor: "#000000",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 50,
  },
  boxPressed: {
    borderColor: "#666666",
    backgroundColor: "#111111",
  },
  calendarIcon: {
    fontSize: 16,
  },
  datePickerText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
    letterSpacing: 0.5,
  },
  headingTitle: {
    fontSize: 52,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 50,
    letterSpacing: -1,
    textAlign: "center",
    alignSelf: "center",
    width: "100%",
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 60,
  },
  timerUnit: {
    alignItems: "center",
  },
  digitCard: {
    width: 52,
    height: 72,
    backgroundColor: "#181818",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#262626",
    alignItems: "center",
    justifyContent: "center",
  },
  digitText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFFFFF",
    fontVariant: ["tabular-nums"],
  },
  labelText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#666666",
    marginTop: 10,
  },
  colonText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#555555",
    marginHorizontal: 1,
    marginTop: -20,
  },
  completedContainer: {
    alignItems: "center",
    paddingVertical: 20,
    marginBottom: 50,
  },
  completedEmoji: {
    fontSize: 56,
    marginBottom: 12,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#10B981",
  },
  footer: {
    marginTop: "auto",
    paddingTop: 20,
  },
  footerText: {
    fontSize: 13,
    color: "#555555",
    fontWeight: "500",
  },
});
