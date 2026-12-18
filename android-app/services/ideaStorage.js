import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@unseen-studioz/saved-ideas-v1";

export async function loadSavedIdeas() {
  try {
    const savedValue = await AsyncStorage.getItem(STORAGE_KEY);

    if (!savedValue) {
      return [];
    }

    const parsedValue = JSON.parse(savedValue);

    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch (error) {
    console.log("Could not load saved ideas", error);
    return [];
  }
}

export async function saveSavedIdeas(ideas) {
  try {
    const safeIdeas = Array.isArray(ideas) ? ideas : [];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(safeIdeas)
    );

    return true;
  } catch (error) {
    console.log("Could not save ideas", error);
    return false;
  }
}

export async function clearSavedIdeas() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.log("Could not clear saved ideas", error);
    return false;
  }
}
