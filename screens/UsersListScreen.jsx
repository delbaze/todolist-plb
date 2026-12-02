import { View, Text, FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";
import Loading from "../components/Loading";
import { Avatar, ListItem } from "@rneui/themed";

const fetchUsers = async () => {
  const response = await fetch("https://dummyjson.com/users");
  if (!response.ok) {
    throw new Error("Impossible de récupérer les utilisateurs");
  }
  return response.json();
};

function UsersListScreen() {
  const { data, isPending, isFetching, isError, error, refetch, isRefetching } =
    useQuery({
      queryKey: ["users"],
      queryFn: fetchUsers,
    });
    
  
  if (isError) {
    return (
      <View style={{ flex: 1 }}>
        <Text>{error.message}</Text>
      </View>
    );
  }
  return (
    <Loading loading={isFetching}>
      <FlatList
        data={data?.users}
        keyExtractor={(user) => user.id}
        onRefresh={refetch}
        refreshing={isRefetching}
        renderItem={({item}) => (
            <ListItem bottomDivider>
                <Avatar rounded source={{uri: item.image}}/>
                <ListItem.Content>
                    <ListItem.Title>
                        {item.firstName} {item.lastName}
                    </ListItem.Title>
                    <ListItem.Subtitle>{item.email}</ListItem.Subtitle>
                </ListItem.Content>
            </ListItem>
        )}
      />
    </Loading>
  );
}

export default UsersListScreen;
