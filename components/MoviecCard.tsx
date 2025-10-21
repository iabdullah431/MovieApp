import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity
        style={{
          width: (Dimensions.get("window").width - 12 * 2 - 12 * (3 - 1)) / 3,
          marginBottom: 12,
        }}
        activeOpacity={0.85}
      >
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x900/1a1a1a/ffffff.png?text=No+Image",
          }}
          style={{
            width: "100%",
            aspectRatio: 2 / 3,
            borderRadius: 10,
          }}
          resizeMode="cover"
        />

        <Text numberOfLines={1} className="text-white text-xs font-bold mt-2">
          {title}
        </Text>

        <View className="flex-row items-center mt-1">
          <Image source={icons.star} className="w-3 h-3 mr-1" />
          <Text className="text-xs text-white">
            {Math.round((vote_average ?? 0) / 2)}
          </Text>
        </View>

        <Text className="text-[10px] text-light-300 mt-1">
          {release_date?.split("-")[0]} • Movie
        </Text>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
