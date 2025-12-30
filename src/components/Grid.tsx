import {Image, Pressable, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import type {Post} from '../lib/providers/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {HomeStackParamList} from '../App';
import useContentStore from '../lib/zustand/contentStore';
import {FlashList} from '@shopify/flash-list';
import SkeletonLoader from './Skeleton';
import useThemeStore from '../lib/zustand/themeStore';

export default function Grid({
  isLoading,
  title,
  posts,
  filter,
  providerValue,
  isSearch = false,
}: {
  isLoading: boolean;
  title: string;
  posts: Post[];
  filter: string;
  providerValue?: string;
  isSearch?: boolean;
}): JSX.Element {
  const {provider} = useContentStore(state => state);
  const {primary} = useThemeStore(state => state);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  return (
    <View className="gap-3 mt-3 px-2">
      <View className="flex flex-row items-center justify-between">
        <Text className="text-2xl font-semibold" style={{color: primary}}>
          {title}
        </Text>
        {filter !== 'recent' && (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ScrollList', {
                title: title,
                filter: filter,
                providerValue: providerValue,
                isSearch: isSearch,
              })
            }>
            <Text className="text-white text-sm">more</Text>
          </TouchableOpacity>
        )}
      </View>
      {isLoading ? (
         <View className="flex flex-row flex-wrap gap-2 justify-between">
          {Array.from({length: 6}).map((_, index) => (
            <View
              className="gap-0 flex mb-3 justify-center items-center"
              key={index}>
              <SkeletonLoader height={150} width={100} />
              <SkeletonLoader height={12} width={97} />
            </View>
          ))}
        </View>
      ) : (
        <View className="flex-row flex-wrap justify-between">
          {posts.slice(0, 6).map((item, index) => (
            <View className="flex flex-col mb-4 w-[32%]" key={index}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Info', {
                    link: item.link,
                    provider: item.provider || providerValue || provider?.value,
                    poster: item?.image,
                  });
                }}>
                <Image
                  className="rounded-md w-full"
                  source={{
                    uri:
                      item?.image ||
                      'https://placehold.jp/24/363636/ffffff/100x150.png?text=vega',
                  }}
                  style={{height: 150}}
                />
              </TouchableOpacity>
              <Text className="text-white text-center truncate w-full text-xs mt-1">
                {item.title.length > 24
                  ? `${item.title.slice(0, 24)}...`
                  : item.title}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
