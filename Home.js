import React,{useState} from 'react';
import {StatusBar, Button, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { datasource } from './Data.js';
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
  opacityStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginHorizontal: 10,
    marginBottom: 5,
  },
  textStyle: {
    flex: 1,
    fontSize: 15,
    margin: 10,
    textAlign: 'left',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  statusStyle: {
    borderWidth: 1,
    padding: 5,
    margin: 10,
  },
  pendingStatus: {
    backgroundColor: 'khaki',
  },
  doneStatus: {
    backgroundColor: 'lightgreen',
  },
  emptyText: {
    fontSize: 15,
    margin: 10,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
  },
  buttonStyle: {
    flex: 1,
    margin: 10,
  },
});

const Home = ({navigation}) => {

  const [mydata, setMydata] = useState([]);

  const getData = async() => {
    let datastr = await AsyncStorage.getItem("taskdata");
    if(datastr!=null) {
      let jsondata = JSON.parse(datastr);
      setMydata(jsondata);
    }
    else {
      setMydata(datasource);
    }
  };

  getData();

  // Additional feature: tap the status to switch between Pending and Completed
  const toggleStatus = async(index) => {
    let tasks = JSON.parse(JSON.stringify(mydata));
    if(tasks[index].status=="Completed") {
      tasks[index].status = "Pending";
    }
    else {
      tasks[index].status = "Completed";
    }
    await AsyncStorage.setItem("taskdata",JSON.stringify(tasks));
  };

  // Overall calculation for the summary
  const showSummary = () => {
    let total = mydata.length;
    let completed = 0;
    for(let i=0; i<mydata.length; i++) {
      if(mydata[i].status=="Completed") {
        completed = completed + 1;
      }
    }
    let pending = total - completed;
    let percent = 0;
    if(total>0) {
      percent = Math.round((completed/total)*100);
    }
    navigation.navigate("Summary",{total:total, completed:completed, pending:pending, percent:percent});
  };

  const renderItem = ({item, index}) => {
    return (
        <TouchableOpacity style={styles.opacityStyle}
                          onPress={()=>
                          {
                            let datastr = JSON.stringify(mydata);
                            navigation.navigate("Edit",{index:index, description:item.description, status:item.status, datastring:datastr});
                          }
                          }
        >
          <Text style={[styles.textStyle, item.status=="Completed" && styles.doneText]}>
            {item.description}
          </Text>
          <TouchableOpacity
              style={[styles.statusStyle, item.status=="Completed" ? styles.doneStatus : styles.pendingStatus]}
              onPress={()=>{toggleStatus(index)}}
          >
            <Text>{item.status}</Text>
          </TouchableOpacity>
        </TouchableOpacity>
    );
  };

  return (
      <View style={styles.container}>
        <StatusBar/>
        <Text style={styles.headerText}>My Tasks</Text>
        <View style={styles.buttonRow}>
          <View style={styles.buttonStyle}>
            <Button title='Add Task'
                    onPress={()=>{
                      let datastr = JSON.stringify(mydata);
                      navigation.navigate("Add",{datastring:datastr});
                    }
                    }
            />
          </View>
          <View style={styles.buttonStyle}>
            <Button title='Summary' onPress={showSummary}/>
          </View>
        </View>
        <FlatList
            data={mydata}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet. Tap "Add Task" to add one.</Text>}
        />
      </View>
  );
};

export default Home;