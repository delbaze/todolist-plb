import { ListItem } from "@rneui/themed";
import Ionicons from "@react-native-vector-icons/ionicons";

function Item({ todo, onToggle, onEdit, onDelete }) {
  const isDone = todo.status === "done";
  return (
    <ListItem bottomDivider>
      <ListItem.CheckBox
        checked={isDone}
        onPress={onToggle}
        checkedIcon={
          <Ionicons name="checkbox-outline" size={24} color="blue" />
        }
        uncheckedIcon={<Ionicons name="square-outline" size={24} />}
      />
      <ListItem.Content>
        <ListItem.Title
          style={{
            color: isDone ? "gray" : "black",
            textDecorationLine: isDone ? "line-through" : "none",
          }}
        >
          {todo.value}
        </ListItem.Title>
      </ListItem.Content>
      <ListItem.Content right style={{ flexDirection: "row", gap: 20 }}>
        <Ionicons name="pencil" size={24} color="gray" onPress={onEdit} />
        <Ionicons name="trash" size={24} color="red" onPress={onDelete}/>
      </ListItem.Content>
    </ListItem>
  );
}

export default Item;
