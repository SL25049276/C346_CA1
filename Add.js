import React,{useState} from 'react';
import { StatusBar, Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
  headerText: {
    fontSize: 20,
    margin: 10,
    padding: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    backgroundColor: 'skyblue',
  },
  labelText: {
    fontSize: 15,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginTop: 10,
  },
  inputStyle: {
    borderWidth: 1,
    margin: 10,
    padding: 8,
  },
  pickerStyle: {
    borderWidth: 1,
    margin: 10,
  },
  buttonStyle: {
    margin: 10,
  },
});

const Add = ({navigation, route}) => {
  const[description,setDescription] = useState("");
  const[status,setStatus] = useState("Pending");

  const setData = async(value) => {
    await AsyncStorage.setItem("taskdata",value);
    navigation.navigate("Home");
  };

  return (
      <View style={styles.container}>
        <StatusBar/>
        <Text style={styles.headerText}>Add Task</Text>

        <Text style={styles.labelText}>Task Description:</Text>
        <TextInput style={styles.inputStyle} maxLength={100} onChangeText={(text)=>setDescription(text)}/>

        <Text style={styles.labelText}>Status:</Text>
        <View style={styles.pickerStyle}>
          <Picker selectedValue={status} onValueChange={(value)=>setStatus(value)}>
            <Picker.Item label='Pending' value='Pending'/>
            <Picker.Item label='Completed' value='Completed'/>
          </Picker>
        </View>

        <View style={styles.buttonStyle}>
          <Button title='Submit'
                  onPress={()=>{
                    if(description=="") {
                      Alert.alert("Please enter a task description");
                      return;
                    }
                    let mydata = JSON.parse(route.params.datastring);
                    let item = {description:description, status:status};
                    mydata.push(item);
                    let stringdata = JSON.stringify(mydata);
                    setData(stringdata);
                  }
                  }
          />
        </View>
      </View>
  );
};

export default Add;