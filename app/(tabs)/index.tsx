import MovieCard from "@/components/MoviecCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }));

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full h-full z-0" />

      <ScrollView
        className="flex-1 px-5"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: 16,
        }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {moviesLoading ? (
          <ActivityIndicator
            size="large"
            color="#7aa2ff"
            className="self-center my-6"
          />
        ) : moviesError ? (
          <Text className="text-red-400 my-4">
            Error: {moviesError?.message}
          </Text>
        ) : (
          <>
            <View className="flex-1 mt-5">
              <SearchBar
                onPress={() => router.push("/search")}
                placeholder="Search for a movie"
              />
              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies
              </Text>
            </View>

            <FlatList
              data={movies ?? []}
              renderItem={({ item }) => <MovieCard {...item} />}
              keyExtractor={(item) => String(item.id)}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: "center",
                gap: 15,
                marginVertical: 16,
              }}
              className="mt-2 pb-16"
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}
