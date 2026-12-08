import { Image, StyleSheet, Text, View, } from "react-native";

type ProductCardProps = {
    id : string,
    name : string,
    price : number,
    image : string,
    type :   string,
    qty : number,
}

export default function ProductCard({id, name, price, image, type, qty}:ProductCardProps){
            return(
                <View style={{backgroundColor:"blue" , margin:10 , padding:20 , borderRadius:25, width:"100%" , }} >
                    <View style={{backgroundColor:"violet" , flexDirection:"row", borderRadius:25 , padding:20 ,}}>
                   <Image source={{uri: image }} width={80} height={80} style={{backgroundColor:"white",
                    flexDirection:"column"
                   }} />
                   <View>
                    <Text style={{}}>name:{name}</Text>
                   <Text >ราคา:{price}</Text>
                    <Text>ประเภท:{type}</Text>
                    <Text >จำนวนคงเหลือ:{qty}</Text>
                   </View>
                 <View>
                    <Text></Text>
                      <Text style={{
                    
                   flexDirection:"column",
                   backgroundColor:"white",
                   borderRadius:5,
                   padding:5,
                   fontWeight:700,
                   width:100 ,

                   }}>ราคา:{price}</Text>

                   
                 </View>
                </View>
                </View>
              )
}

const cardStyle = StyleSheet.create({
    box:{
        width:"100%" ,
        backgroundColor:"blue",
        flexDirection:"row",
       // margin:10,
        //gap:10,
        padding:10,
    }
})
