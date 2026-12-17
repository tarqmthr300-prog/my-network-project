import math

def ip_to_num(ip):
    p = list(map(int, ip.split('.')))
    return (p[0]*16777216) + (p[1]*65536) + (p[2]*256) + p[3]

def num_to_ip(num):
    return f"{(num//16777216)%256}.{(num//65536)%256}.{(num//256)%256}.{num%256}"

def calc_subnet(ip, cidr, subnets_count):
    bits = int(math.log2(subnets_count))
    new_cidr = cidr + bits
    total_old = 2 ** (32 - cidr)
    total_new = 2 ** (32 - new_cidr)
    hosts = total_new - 2
    ip_num = ip_to_num(ip)
    network_num = (ip_num // total_old) * total_old

    print("="*40)
    print(f"الشبكة الأصلية: {num_to_ip(network_num)}/{cidr}")
    print(f"الماسك الأصلي: {num_to_ip(4294967295 - (total_old - 1))}")
    print(f"الماسك الجديد: {num_to_ip(4294967295 - (total_new - 1))} /{new_cidr}")
    print(f"عدد الأجهزة لكل شبكة: {hosts}")
    print("="*40)
    for i in range(subnets_count):
        start = network_num + (i * total_new)
        end = start + total_new - 1
        print(f"{i+1}. الشبكة: {num_to_ip(start)}/{new_cidr}")
        print(f"   من: {num_to_ip(start+1)}  إلى: {num_to_ip(end-1)}")
        print(f"   برودكاست: {num_to_ip(end)}")
        print("-"*40)

# التجربة
calc_subnet("178.168.0.0", 16, 8)