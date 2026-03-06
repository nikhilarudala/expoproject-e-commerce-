import axios from "axios";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome'; 

export const ProductList = () => {
    const [productlist, setProductList] = useState([]);
    const [text, setText] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('https://fakestoreapi.com/products');
                setProductList(response.data);
            }
            catch (e) {
                console.log("the error is", e);
            }
        }
        fetchProducts();
    }, []);

    const renderItems = ({ item }: any) => {
        item.title.startsWith(text[0]) ? console.log("working fine", text[0]) : '';
        console.log("the items are=========>", item);
        return (
            <View style={{ marginBottom: 20 }}>
                <Image source={{ uri: `${item.image}` }} style={styles.image} />
                <Text style={styles.heading}>{item.title}</Text>
                <>
                    <Text style={styles.heading}>{item.rating.rate}</Text>
                </>
                <Text style={styles.review}>{item.rating.count} + bought in past month</Text>
                <View style={styles.pricecontainer}>
                    <Text style={[styles.heading, styles.discount]}>-{(item.price % 10).toFixed(2)} %</Text>
                    <Text style={styles.heading}>₹ {item.price * 100}</Text>
                </View>
                <TouchableOpacity>

                </TouchableOpacity>
            </View>
        )
    }
    const filteredList = productlist.filter((item:any)=>{return item?.title?.toLowerCase().startsWith(text.toLowerCase())}, [])
    return (
        <View style={styles.container}>
            <View>
                <Icon />
                <TextInput style={styles.input} value={text} onChangeText={(item)=>setText(item)}/>
            </View>
            <FlatList data={filteredList} renderItem={(item) => renderItems(item)} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F3F3',
        paddingHorizontal: 20,
        gap:8,
        paddingTop:8
    },
    image: {
        width: '100%',
        height: 150,
        resizeMode: 'contain',
        borderRadius: 2,
        backgroundColor: 'lightgrey'
    },
    review: {
        fontSize: 10
    },
    heading: {
        fontSize: 14,
        fontWeight: '500',
        color: '#1C1B1F',
    },
    pricecontainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10
    },
    discount: {
        color: 'red'
    },
    input: {
        backgroundColor:'#FFFFFF',
        borderRadius: 8,
        padding: 4,
        borderWidth:1,
        borderColor:'lightgrey'
    }
})